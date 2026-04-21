import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const getWallets = async (req: AuthRequest, res: Response) => {
  try {
    const wallets = await prisma.wallet.findMany({
      where: { userId: req.userId }
    });

    res.json({
      success: true,
      data: wallets
    });
  } catch (error) {
    console.error('Get wallets error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des portefeuilles' });
  }
};

export const getWalletByCurrency = async (req: AuthRequest, res: Response) => {
  try {
    const { currency } = req.params;

    const wallet = await prisma.wallet.findUnique({
      where: {
        userId_currency: {
          userId: req.userId!,
          currency: currency.toUpperCase()
        }
      }
    });

    if (!wallet) {
      return res.status(404).json({ error: 'Portefeuille non trouvé' });
    }

    res.json({
      success: true,
      data: wallet
    });
  } catch (error) {
    console.error('Get wallet error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération du portefeuille' });
  }
};

export const getTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { limit = 50, offset = 0 } = req.query;

    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: Number(offset)
    });

    const total = await prisma.transaction.count({
      where: { userId: req.userId }
    });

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
