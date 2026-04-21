import { Response } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { type, orderType, baseCurrency, quoteCurrency, amount, price } = req.body;
    const userId = req.userId!;

    // Vérifier le portefeuille
    const currency = type === 'BUY' ? quoteCurrency : baseCurrency;
    const wallet = await prisma.wallet.findUnique({
      where: {
        userId_currency: {
          userId,
          currency
        }
      }
    });

    if (!wallet) {
      return res.status(400).json({ error: 'Portefeuille non trouvé' });
    }

    // Calculer le montant nécessaire
    let requiredAmount: number;
    if (orderType === 'MARKET') {
      const marketPrice = await prisma.marketPrice.findUnique({
        where: {
          baseCurrency_quoteCurrency: {
            baseCurrency,
            quoteCurrency
          }
        }
      });

      if (!marketPrice) {
        return res.status(400).json({ error: 'Prix du marché non disponible' });
      }

      requiredAmount = type === 'BUY' ? amount * marketPrice.price : amount;
    } else {
      requiredAmount = type === 'BUY' ? amount * price! : amount;
    }

    // Vérifier le solde
    if (wallet.balance < requiredAmount) {
      return res.status(400).json({ error: 'Solde insuffisant' });
    }

    // Créer l'ordre
    const order = await prisma.order.create({
      data: {
        userId,
        type,
        orderType,
        baseCurrency,
        quoteCurrency,
        amount,
        price: orderType === 'LIMIT' ? price : undefined,
        status: 'OPEN'
      }
    });

    // Verrouiller les fonds
    await prisma.wallet.update({
      where: { id: wallet.id },
      data: {
        balance: wallet.balance - requiredAmount,
        locked: wallet.locked + requiredAmount
      }
    });

    // Si ordre au marché, exécuter immédiatement (simplifié)
    if (orderType === 'MARKET') {
      await executeMarketOrder(order.id);
    }

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'ordre' });
  }
};

async function executeMarketOrder(orderId: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId }
    });

    if (!order) return;

    const marketPrice = await prisma.marketPrice.findUnique({
      where: {
        baseCurrency_quoteCurrency: {
          baseCurrency: order.baseCurrency,
          quoteCurrency: order.quoteCurrency
        }
      }
    });

    if (!marketPrice) return;

    // Mettre à jour l'ordre
    await prisma.order.update({
      where: { id: orderId },
      data: {
        filled: order.amount,
        status: 'FILLED',
        price: marketPrice.price
      }
    });

    // Mettre à jour les portefeuilles
    if (order.type === 'BUY') {
      // Débloquer quote currency
      const quoteWallet = await prisma.wallet.findUnique({
        where: {
          userId_currency: {
            userId: order.userId,
            currency: order.quoteCurrency
          }
        }
      });

      if (quoteWallet) {
        const lockedAmount = order.amount * marketPrice.price;
        await prisma.wallet.update({
          where: { id: quoteWallet.id },
          data: {
            locked: quoteWallet.locked - lockedAmount
          }
        });
      }

      // Ajouter base currency
      const baseWallet = await prisma.wallet.findUnique({
        where: {
          userId_currency: {
            userId: order.userId,
            currency: order.baseCurrency
          }
        }
      });

      if (baseWallet) {
        await prisma.wallet.update({
          where: { id: baseWallet.id },
          data: {
            balance: baseWallet.balance + order.amount
          }
        });
      }
    } else {
      // SELL: logique inverse
      const baseWallet = await prisma.wallet.findUnique({
        where: {
          userId_currency: {
            userId: order.userId,
            currency: order.baseCurrency
          }
        }
      });

      if (baseWallet) {
        await prisma.wallet.update({
          where: { id: baseWallet.id },
          data: {
            locked: baseWallet.locked - order.amount
          }
        });
      }

      const quoteWallet = await prisma.wallet.findUnique({
        where: {
          userId_currency: {
            userId: order.userId,
            currency: order.quoteCurrency
          }
        }
      });

      if (quoteWallet) {
        await prisma.wallet.update({
          where: { id: quoteWallet.id },
          data: {
            balance: quoteWallet.balance + (order.amount * marketPrice.price)
          }
        });
      }
    }

    // Créer la transaction
    await prisma.transaction.create({
      data: {
        userId: order.userId,
        type: 'TRADE',
        currency: order.baseCurrency,
        amount: order.amount,
        status: 'COMPLETED',
        metadata: {
          orderId: order.id,
          price: marketPrice.price,
          quoteCurrency: order.quoteCurrency
        }
      }
    });
  } catch (error) {
    console.error('Execute market order error:', error);
  }
}

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    const where: any = { userId: req.userId };
    if (status) {
      where.status = status;
    }

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: Number(offset)
    });

    const total = await prisma.order.count({ where });

    res.json({
      success: true,
      data: {
        orders,
        total,
        limit: Number(limit),
        offset: Number(offset)
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des ordres' });
  }
};

export const cancelOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { orderId } = req.params;

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: req.userId
      }
    });

    if (!order) {
      return res.status(404).json({ error: 'Ordre non trouvé' });
    }

    if (order.status !== 'OPEN') {
      return res.status(400).json({ error: 'Impossible d\'annuler cet ordre' });
    }

    // Débloquer les fonds
    const currency = order.type === 'BUY' ? order.quoteCurrency : order.baseCurrency;
    const wallet = await prisma.wallet.findUnique({
      where: {
        userId_currency: {
          userId: req.userId!,
          currency
        }
      }
    });

    if (wallet) {
      const lockedAmount = order.type === 'BUY' 
        ? (order.amount * (order.price || 0))
        : order.amount;

      await prisma.wallet.update({
        where: { id: wallet.id },
        data: {
          balance: wallet.balance + lockedAmount,
          locked: wallet.locked - lockedAmount
        }
      });
    }

    // Annuler l'ordre
    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'CANCELLED' }
    });

    res.json({
      success: true,
      message: 'Ordre annulé avec succès'
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ error: 'Erreur lors de l\'annulation de l\'ordre' });
  }
};
