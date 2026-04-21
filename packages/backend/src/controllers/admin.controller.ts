
import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

// ===== EXCHANGE RATES =====

export const getExchangeRates = async (req: AuthRequest, res: Response) => {
  try {
    const rates = await prisma.exchangeRate.findMany({
      orderBy: { cryptoCurrency: 'asc' }
    });

    res.json({
      success: true,
      data: rates
    });
  } catch (error) {
    console.error('Get rates error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des taux' });
  }
};

export const createExchangeRate = async (req: AuthRequest, res: Response) => {
  try {
    const { cryptoCurrency, rateInMGA } = req.body;

    // Vérifier si existe déjà
    const existing = await prisma.exchangeRate.findUnique({
      where: { cryptoCurrency }
    });

    if (existing) {
      return res.status(400).json({ error: 'Ce taux existe déjà. Utilisez la mise à jour.' });
    }

    const rate = await prisma.exchangeRate.create({
      data: {
        cryptoCurrency,
        rateInMGA: parseFloat(rateInMGA)
      }
    });

    res.status(201).json({
      success: true,
      data: rate,
      message: 'Taux de change créé avec succès'
    });
  } catch (error) {
    console.error('Create rate error:', error);
    res.status(500).json({ error: 'Erreur lors de la création du taux' });
  }
};

export const updateExchangeRate = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { rateInMGA } = req.body;

    const rate = await prisma.exchangeRate.update({
      where: { id },
      data: {
        rateInMGA: parseFloat(rateInMGA),
        updatedAt: new Date()
      }
    });

    res.json({
      success: true,
      data: rate,
      message: 'Taux de change mis à jour'
    });
  } catch (error) {
    console.error('Update rate error:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du taux' });
  }
};

export const deleteExchangeRate = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.exchangeRate.delete({
      where: { id }
    });

    res.json({
      success: true,
      message: 'Taux de change supprimé'
    });
  } catch (error) {
    console.error('Delete rate error:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression du taux' });
  }
};

// ===== TISINDAY ADDRESSES =====

export const getTisindayAddresses = async (req: AuthRequest, res: Response) => {
  try {
    const addresses = await prisma.tisindayAddress.findMany({
      orderBy: { cryptoCurrency: 'asc' }
    });

    res.json({
      success: true,
      data: addresses
    });
  } catch (error) {
    console.error('Get addresses error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des adresses' });
  }
};

export const createTisindayAddress = async (req: AuthRequest, res: Response) => {
  try {
    const { cryptoCurrency, address, network } = req.body;

    const tisindayAddress = await prisma.tisindayAddress.create({
      data: {
        cryptoCurrency,
        address,
        network,
        isActive: true
      }
    });

    res.status(201).json({
      success: true,
      data: tisindayAddress,
      message: 'Adresse Tisinday créée avec succès'
    });
  } catch (error) {
    console.error('Create address error:', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'adresse' });
  }
};

export const updateTisindayAddress = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { address, isActive } = req.body;

    const tisindayAddress = await prisma.tisindayAddress.update({
      where: { id },
      data: {
        address,
        isActive
      }
    });

    res.json({
      success: true,
      data: tisindayAddress,
      message: 'Adresse Tisinday mise à jour'
    });
  } catch (error) {
    console.error('Update address error:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'adresse' });
  }
};

export const deleteTisindayAddress = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.tisindayAddress.delete({
      where: { id }
    });

    res.json({
      success: true,
      message: 'Adresse Tisinday supprimée'
    });
  } catch (error) {
    console.error('Delete address error:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'adresse' });
  }
};

// ===== MOBILE MONEY ACCOUNTS =====

export const getMobileMoneyAccounts = async (req: AuthRequest, res: Response) => {
  try {
    const accounts = await prisma.mobileMoneyAccount.findMany({
      orderBy: { provider: 'asc' }
    });

    res.json({
      success: true,
      data: accounts
    });
  } catch (error) {
    console.error('Get MM accounts error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des comptes' });
  }
};

export const createMobileMoneyAccount = async (req: AuthRequest, res: Response) => {
  try {
    const { provider, phoneNumber, accountName } = req.body;

    const account = await prisma.mobileMoneyAccount.create({
      data: {
        provider,
        phoneNumber,
        accountName,
        isActive: true
      }
    });

    res.status(201).json({
      success: true,
      data: account,
      message: 'Compte Mobile Money créé avec succès'
    });
  } catch (error) {
    console.error('Create MM account error:', error);
    res.status(500).json({ error: 'Erreur lors de la création du compte' });
  }
};

export const updateMobileMoneyAccount = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { phoneNumber, accountName, isActive } = req.body;

    const account = await prisma.mobileMoneyAccount.update({
      where: { id },
      data: {
        phoneNumber,
        accountName,
        isActive
      }
    });

    res.json({
      success: true,
      data: account,
      message: 'Compte Mobile Money mis à jour'
    });
  } catch (error) {
    console.error('Update MM account error:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour du compte' });
  }
};

export const deleteMobileMoneyAccount = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.mobileMoneyAccount.delete({
      where: { id }
    });

    res.json({
      success: true,
      message: 'Compte Mobile Money supprimé'
    });
  } catch (error) {
    console.error('Delete MM account error:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression du compte' });
  }
};
