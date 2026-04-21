import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';

export const getMarketPrices = async (req: Request, res: Response) => {
  try {
    const prices = await prisma.marketPrice.findMany({
      orderBy: { volume24h: 'desc' }
    });

    res.json({
      success: true,
      data: prices
    });
  } catch (error) {
    console.error('Get market prices error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des prix' });
  }
};

export const getMarketPrice = async (req: Request, res: Response) => {
  try {
    const { base, quote } = req.params;

    const price = await prisma.marketPrice.findUnique({
      where: {
        baseCurrency_quoteCurrency: {
          baseCurrency: base.toUpperCase(),
          quoteCurrency: quote.toUpperCase()
        }
      }
    });

    if (!price) {
      return res.status(404).json({ error: 'Paire de trading non trouvée' });
    }

    res.json({
      success: true,
      data: price
    });
  } catch (error) {
    console.error('Get market price error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération du prix' });
  }
};
