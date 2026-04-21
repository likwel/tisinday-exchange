
import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';


export const createDeposit = async (req: AuthRequest, res: Response) => {
  try {
    const { provider, amount, phoneNumber, cryptoCurrency, recipientId : cryptoAddress, walletType } = req.body;
    const userId = req.userId!;

    // Validation de l'adresse crypto
    if (!cryptoAddress || cryptoAddress.length < 10) {
      return res.status(400).json({ error: 'Adresse crypto invalide' });
    }

    // Récupérer le taux de change
    const rate = await prisma.exchangeRate.findUnique({
      where: { cryptoCurrency }
    });

    if (!rate) {
      return res.status(400).json({ error: 'Crypto-monnaie non supportée' });
    }

    // Calculer le montant crypto
    const cryptoAmount = amount / rate.rateInMGA;

    // Créer la demande de dépôt
    const transaction = await prisma.mobileMoneyTransaction.create({
      data: {
        userId,
        type: 'DEPOSIT',
        provider,
        amount,
        cryptoAmount,
        cryptoCurrency,
        phoneNumber,
        cryptoAddress,      // NOUVEAU
        walletType,         // NOUVEAU
        status: 'PENDING'
      }
    });

    res.status(201).json({
      success: true,
      data: transaction,
      message: 'Demande de dépôt créée. Veuillez effectuer le paiement Mobile Money'
    });
  } catch (error) {
    console.error('Create deposit error:', error);
    res.status(500).json({ error: 'Erreur lors de la création du dépôt' });
  }
};

// Modifier la fonction createWithdrawal :

export const createWithdrawal = async (req: AuthRequest, res: Response) => {
  try {
    const { provider, cryptoAmount, phoneNumber, cryptoCurrency } = req.body;
    const userId = req.userId!;

    // Récupérer le taux de change
    const rate = await prisma.exchangeRate.findUnique({
      where: { cryptoCurrency }
    });

    if (!rate) {
      return res.status(400).json({ error: 'Crypto-monnaie non supportée' });
    }

    // Récupérer l'adresse Tisinday pour cette crypto
    const tisindayAddress = await prisma.tisindayAddress.findFirst({
      where: {
        cryptoCurrency,
        isActive: true
      }
    });

    if (!tisindayAddress) {
      return res.status(400).json({ error: 'Adresse Tisinday non disponible pour cette crypto' });
    }

    // Calculer le montant en MGA
    const amount = cryptoAmount * rate.rateInMGA;

    // Créer la demande de retrait
    const transaction = await prisma.mobileMoneyTransaction.create({
      data: {
        userId,
        type: 'WITHDRAWAL',
        provider,
        amount,
        cryptoAmount,
        cryptoCurrency,
        phoneNumber,
        status: 'PENDING'
      }
    });

    res.status(201).json({
      success: true,
      data: {
        ...transaction,
        tisindayAddress: tisindayAddress.address  // Retourner l'adresse Tisinday
      },
      message: 'Demande de retrait créée. Envoyez vos crypto à l\'adresse indiquée.'
    });
  } catch (error) {
    console.error('Create withdrawal error:', error);
    res.status(500).json({ error: 'Erreur lors de la création du retrait' });
  }
};

// Modifier uploadProof pour accepter txHash :

export const uploadProof = async (req: AuthRequest, res: Response) => {
  try {
    const { transactionId } = req.params;
    const { proofImage, referenceNumber, txHash } = req.body;
    const userId = req.userId!;

    const transaction = await prisma.mobileMoneyTransaction.findFirst({
      where: {
        id: transactionId,
        userId
      }
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction non trouvée' });
    }

    if (transaction.status !== 'PENDING') {
      return res.status(400).json({ error: 'Cette transaction ne peut plus être modifiée' });
    }

    await prisma.mobileMoneyTransaction.update({
      where: { id: transactionId },
      data: {
        proofImage,
        referenceNumber,
        txHash,           // NOUVEAU
        status: 'CONFIRMED'
      }
    });

    res.json({
      success: true,
      message: transaction.type === 'DEPOSIT' 
        ? 'Preuve de paiement envoyée. En attente de validation.'
        : 'Hash de transaction enregistré. Vérification de la blockchain en cours.'
    });
  } catch (error) {
    console.error('Upload proof error:', error);
    res.status(500).json({ error: 'Erreur lors de l\'envoi de la preuve' });
  }
};

export const getTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { type, status, limit = 50, offset = 0 } = req.query;
    const userId = req.userId!;

    const where: any = { userId };
    if (type) where.type = type;
    if (status) where.status = status;

    const transactions = await prisma.mobileMoneyTransaction.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: Number(offset)
    });

    const total = await prisma.mobileMoneyTransaction.count({ where });

    res.json({
      success: true,
      data: {
        transactions,
        total,
        limit: Number(limit),
        offset: Number(offset)
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des transactions' });
  }
};

export const getExchangeRates = async (req: AuthRequest, res: Response) => {
  try {
    const rates = await prisma.exchangeRate.findMany();

    res.json({
      success: true,
      data: rates
    });
  } catch (error) {
    console.error('Get exchange rates error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des taux' });
  }
};

export const cancelTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const { transactionId } = req.params;
    const userId = req.userId!;

    const transaction = await prisma.mobileMoneyTransaction.findFirst({
      where: {
        id: transactionId,
        userId
      }
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction non trouvée' });
    }

    if (transaction.status !== 'PENDING') {
      return res.status(400).json({ error: 'Cette transaction ne peut plus être annulée' });
    }

    // Si retrait, débloquer les fonds
    if (transaction.type === 'WITHDRAWAL') {
      const wallet = await prisma.wallet.findUnique({
        where: {
          userId_currency: {
            userId,
            currency: transaction.cryptoCurrency
          }
        }
      });

      if (wallet) {
        await prisma.wallet.update({
          where: { id: wallet.id },
          data: {
            balance: wallet.balance + transaction.cryptoAmount,
            locked: wallet.locked - transaction.cryptoAmount
          }
        });
      }
    }

    await prisma.mobileMoneyTransaction.update({
      where: { id: transactionId },
      data: { status: 'CANCELLED' }
    });

    res.json({
      success: true,
      message: 'Transaction annulée avec succès'
    });
  } catch (error) {
    console.error('Cancel transaction error:', error);
    res.status(500).json({ error: 'Erreur lors de l\'annulation' });
  }
};

export const getMobileMoneyAccounts = async (req: AuthRequest, res: Response) => {
  try {
    const accounts = await prisma.mobileMoneyAccount.findMany({
      where: { isActive: true }
    });

    res.json({
      success: true,
      data: accounts
    });
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des comptes' });
  }
};
