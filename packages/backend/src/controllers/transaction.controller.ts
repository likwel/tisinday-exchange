// src/controllers/transaction.controller.ts

import { Request, Response } from 'express';
import { 
  PrismaClient, 
  TransactionType, 
  TransactionStatus,
  MobileMoneyType,
  MobileMoneyStatus,
  MobileMoneyProvider
} from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';

const prisma = new PrismaClient();

// ════════════════════════════════════════════════════════════════
// ROUTES UTILISATEUR
// ════════════════════════════════════════════════════════════════

/**
 * GET /api/transactions/user/:userId
 * Récupérer les transactions d'un utilisateur
 */
export const getUserTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const { page = '1', perPage = '10', status, type, search } = req.query;

    // Vérifier que l'utilisateur demande ses propres transactions
    if (req.userId !== userId) {
      // Si pas admin, refuser
      const user = await prisma.user.findUnique({
        where: { id: req.userId! },
        select: { role: true }
      });

      if (user?.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ message: 'Accès refusé' });
      }
    }

    // Construction des filtres
    const where: any = { userId };

    if (status && status !== 'tous') {
      where.status = status as TransactionStatus;
    }

    if (type && type !== 'tous') {
      where.type = type as TransactionType;
    }

    if (search) {
      where.OR = [
        { id: { contains: search as string, mode: 'insensitive' } },
        { txHash: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    // Compter le total
    const total = await prisma.transaction.count({ where });

    // Récupérer les transactions avec pagination
    const pageNum = parseInt(page as string);
    const perPageNum = parseInt(perPage as string);
    const skip = (pageNum - 1) * perPageNum;

    const transactions = await prisma.transaction.findMany({
      where,
      skip,
      take: perPageNum,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true
          }
        }
      }
    });

    // Formater les données pour le frontend
    const formattedTransactions = transactions.map(t => ({
      id: hashToNumber(t.id),  // Convertir UUID en nombre pour le frontend
      userId: t.userId,
      user: t.user.username,
      type: mapTransactionType(t.type),
      montant: t.amount.toString(),
      devise: t.currency,
      status: mapTransactionStatus(t.status),
      date: t.createdAt.toISOString(),
      description: `${t.type} - ${t.currency}`,
      reference: t.id.substring(0, 10).toUpperCase(),
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString()
    }));

    res.json({
      transactions: formattedTransactions,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / perPageNum)
    });
  } catch (error) {
    console.error('Error fetching user transactions:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des transactions' });
  }
};

/**
 * GET /api/transactions/:id
 * Récupérer une transaction par ID
 */
export const getTransactionById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true
          }
        }
      }
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction non trouvée' });
    }

    // Vérifier les permissions
    if (transaction.userId !== req.userId) {
      const user = await prisma.user.findUnique({
        where: { id: req.userId! },
        select: { role: true }
      });

      if (user?.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ message: 'Accès refusé' });
      }
    }

    const formatted = {
      id: hashToNumber(transaction.id),
      userId: transaction.userId,
      user: transaction.user.username,
      type: mapTransactionType(transaction.type),
      montant: transaction.amount.toString(),
      devise: transaction.currency,
      status: mapTransactionStatus(transaction.status),
      date: transaction.createdAt.toISOString(),
      description: `${transaction.type} - ${transaction.currency}`,
      reference: transaction.id.substring(0, 10).toUpperCase(),
      txHash: transaction.txHash,
      fee: transaction.fee,
      metadata: transaction.metadata,
      createdAt: transaction.createdAt.toISOString(),
      updatedAt: transaction.updatedAt.toISOString()
    };

    res.json(formatted);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération de la transaction' });
  }
};

/**
 * GET /api/transactions/user/:userId/export
 * Exporter les transactions en CSV
 */
export const exportUserTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    // Vérifier les permissions
    if (req.userId !== userId) {
      const user = await prisma.user.findUnique({
        where: { id: req.userId! },
        select: { role: true }
      });

      if (user?.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ message: 'Accès refusé' });
      }
    }

    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { username: true }
        }
      }
    });

    // Générer le CSV
    const csv = [
      'ID,Référence,Type,Montant,Devise,Statut,Date,Description',
      ...transactions.map(t => {
        const ref = t.id.substring(0, 10).toUpperCase();
        const type = mapTransactionType(t.type);
        const status = mapTransactionStatus(t.status);
        const date = t.createdAt.toISOString().split('T')[0];
        const desc = `${t.type} - ${t.currency}`;
        return `${t.id},${ref},${type},${t.amount},${t.currency},${status},${date},"${desc}"`;
      })
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=transactions_${userId}_${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Error exporting transactions:', error);
    res.status(500).json({ message: 'Erreur lors de l\'export' });
  }
};

// ════════════════════════════════════════════════════════════════
// ROUTES ADMIN
// ════════════════════════════════════════════════════════════════

/**
 * GET /api/admin/transactions
 * Récupérer toutes les transactions MobileMoneyTransaction (ADMIN uniquement)
 */
export const getAllTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { page = '1', perPage = '10', status, type, search } = req.query;

    // Construction des filtres pour MobileMoneyTransaction
    const where: any = {};
    
    if (status && status !== 'tous') {
      where.status = status as MobileMoneyStatus;
    }

    if (type && type !== 'tous') {
      where.type = type as MobileMoneyType;
    }

    if (search) {
      where.OR = [
        { id: { contains: search as string, mode: 'insensitive' } },
        { txHash: { contains: search as string, mode: 'insensitive' } },
        { phoneNumber: { contains: search as string, mode: 'insensitive' } },
        { referenceNumber: { contains: search as string, mode: 'insensitive' } },
        { cryptoAddress: { contains: search as string, mode: 'insensitive' } },
        { user: { username: { contains: search as string, mode: 'insensitive' } } },
        { user: { email: { contains: search as string, mode: 'insensitive' } } }
      ];
    }

    // Compter le total
    const total = await prisma.mobileMoneyTransaction.count({ where });

    // Récupérer les transactions avec pagination
    const pageNum = parseInt(page as string);
    const perPageNum = parseInt(perPage as string);
    const skip = (pageNum - 1) * perPageNum;

    const transactions = await prisma.mobileMoneyTransaction.findMany({
      where,
      skip,
      take: perPageNum,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true
          }
        }
      }
    });

    // Formater les données
    const formattedTransactions = transactions.map(t => ({
      id: hashToNumber(t.id),
      userId: t.userId,
      user: t.user.username,
      type: mapMobileMoneyType(t.type),
      montant: t.amount.toString(),
      devise: 'MGA',
      status: mapMobileMoneyStatus(t.status),
      date: t.createdAt.toISOString(),
      description: `Mobile Money ${t.provider} - ${t.type} - ${t.cryptoAmount} ${t.cryptoCurrency}`,
      reference: t.referenceNumber || t.id.substring(0, 10).toUpperCase(),
      
      // Champs spécifiques MobileMoneyTransaction
      phoneNumber: t.phoneNumber,
      provider: t.provider,
      cryptoAmount: t.cryptoAmount.toString(),
      cryptoCurrency: t.cryptoCurrency,
      cryptoAddress: t.cryptoAddress,
      walletType: t.walletType,
      txHash: t.txHash,
      referenceNumber: t.referenceNumber,
      proofImage: t.proofImage,
      adminNotes: t.adminNotes,
      
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString()
    }));

    res.json({
      transactions: formattedTransactions,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / perPageNum)
    });
  } catch (error) {
    console.error('Error fetching all transactions:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des transactions' });
  }
};

/**
 * POST /api/admin/transactions/:id/validate
 * Valider une transaction
 */
export const validateTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const transaction = await prisma.transaction.update({
      where: { id },
      data: { 
        status: 'COMPLETED',
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true
          }
        }
      }
    });

    const formatted = {
      id: hashToNumber(transaction.id),
      userId: transaction.userId,
      user: transaction.user.username,
      type: mapTransactionType(transaction.type),
      montant: transaction.amount.toString(),
      devise: transaction.currency,
      status: mapTransactionStatus(transaction.status),
      date: transaction.createdAt.toISOString(),
      description: `${transaction.type} - ${transaction.currency}`,
      reference: transaction.id.substring(0, 10).toUpperCase(),
      createdAt: transaction.createdAt.toISOString(),
      updatedAt: transaction.updatedAt.toISOString()
    };

    res.json(formatted);
  } catch (error) {
    console.error('Error validating transaction:', error);
    res.status(500).json({ message: 'Erreur lors de la validation' });
  }
};

/**
 * POST /api/admin/transactions/:id/reject
 * Rejeter une transaction
 */
export const rejectTransaction = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const transaction = await prisma.transaction.update({
      where: { id },
      data: { 
        status: 'CANCELLED',
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true
          }
        }
      }
    });

    const formatted = {
      id: hashToNumber(transaction.id),
      userId: transaction.userId,
      user: transaction.user.username,
      type: mapTransactionType(transaction.type),
      montant: transaction.amount.toString(),
      devise: transaction.currency,
      status: mapTransactionStatus(transaction.status),
      date: transaction.createdAt.toISOString(),
      description: `${transaction.type} - ${transaction.currency}`,
      reference: transaction.id.substring(0, 10).toUpperCase(),
      createdAt: transaction.createdAt.toISOString(),
      updatedAt: transaction.updatedAt.toISOString()
    };

    res.json(formatted);
  } catch (error) {
    console.error('Error rejecting transaction:', error);
    res.status(500).json({ message: 'Erreur lors du rejet' });
  }
};

/**
 * POST /api/admin/transactions/bulk-validate
 * Valider plusieurs transactions
 */
export const bulkValidateTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'IDs invalides' });
    }

    // Les IDs viennent du frontend comme nombres, convertir en UUIDs
    // Note: Adapter selon votre logique de mapping ID
    const transactions = await prisma.transaction.findMany({
      where: { 
        id: { in: ids.map(id => String(id)) }
      },
      select: { id: true }
    });

    const uuidIds = transactions.map(t => t.id);

    const result = await prisma.transaction.updateMany({
      where: { id: { in: uuidIds } },
      data: { 
        status: 'COMPLETED',
        updatedAt: new Date()
      }
    });

    res.json({
      success: true,
      count: result.count,
      message: `${result.count} transaction(s) validée(s)`
    });
  } catch (error) {
    console.error('Error bulk validating:', error);
    res.status(500).json({ message: 'Erreur lors de la validation groupée' });
  }
};

/**
 * POST /api/admin/transactions/bulk-reject
 * Rejeter plusieurs transactions
 */
export const bulkRejectTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'IDs invalides' });
    }

    const transactions = await prisma.transaction.findMany({
      where: { 
        id: { in: ids.map(id => String(id)) }
      },
      select: { id: true }
    });

    const uuidIds = transactions.map(t => t.id);

    const result = await prisma.transaction.updateMany({
      where: { id: { in: uuidIds } },
      data: { 
        status: 'CANCELLED',
        updatedAt: new Date()
      }
    });

    res.json({
      success: true,
      count: result.count,
      message: `${result.count} transaction(s) rejetée(s)`
    });
  } catch (error) {
    console.error('Error bulk rejecting:', error);
    res.status(500).json({ message: 'Erreur lors du rejet groupé' });
  }
};

/**
 * GET /api/admin/transactions/export
 * Exporter toutes les transactions en CSV
 */
export const exportAllTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { username: true, email: true }
        }
      }
    });

    // Générer le CSV
    const csv = [
      'ID,Référence,Utilisateur,Email,Type,Montant,Devise,Statut,Date,Description',
      ...transactions.map(t => {
        const ref = t.id.substring(0, 10).toUpperCase();
        const type = mapTransactionType(t.type);
        const status = mapTransactionStatus(t.status);
        const date = t.createdAt.toISOString().split('T')[0];
        const desc = `${t.type} - ${t.currency}`;
        return `${t.id},${ref},${t.user.username},${t.user.email},${type},${t.amount},${t.currency},${status},${date},"${desc}"`;
      })
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=all_transactions_${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Error exporting all transactions:', error);
    res.status(500).json({ message: 'Erreur lors de l\'export' });
  }
};

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════

function mapTransactionType(type: TransactionType): string {
  const mapping: Record<TransactionType, string> = {
    DEPOSIT: 'depot',
    WITHDRAWAL: 'retrait',
    TRADE: 'achat',
    FEE: 'transfert'
  };
  return mapping[type] || 'autre';
}

function mapTransactionStatus(status: TransactionStatus): string {
  const mapping: Record<TransactionStatus, string> = {
    PENDING: 'en_attente',
    COMPLETED: 'validee',
    FAILED: 'rejetee',
    CANCELLED: 'annulee'
  };
  return mapping[status] || 'en_attente';
}

// Fonctions de mapping pour MobileMoneyType
function mapMobileMoneyType(type: MobileMoneyType): string {
  const typeMap: Record<string, string> = {
    'DEPOSIT': 'depot',
    'WITHDRAWAL': 'retrait',
    'BUY': 'achat',
    'SELL': 'vente'
  };
  return typeMap[type] || type.toLowerCase();
}

// Fonctions de mapping pour MobileMoneyStatus
function mapMobileMoneyStatus(status: MobileMoneyStatus): string {
  const statusMap: Record<string, string> = {
    'PENDING': 'en_attente',
    'COMPLETED': 'validee',
    'FAILED': 'rejetee',
    'CANCELLED': 'annulee',
    'PROCESSING': 'en_cours'
  };
  return statusMap[status] || status.toLowerCase();
}

// Convertir UUID en nombre pour le frontend (pour compatibilité)
function hashToNumber(uuid: string): number {
  // Simple hash - peut être amélioré selon vos besoins
  let hash = 0;
  for (let i = 0; i < uuid.length; i++) {
    const char = uuid.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// src/controllers/transaction.controller.ts

/**
 * GET /api/transactions/mobile-money/user/:userId
 * Récupérer les transactions Mobile Money d'un utilisateur
 */
export const getUserMobileMoneyTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const { page = '1', perPage = '10', status, type, search } = req.query;

    // Vérifier que l'utilisateur demande ses propres transactions
    if (req.userId !== userId) {
      // Si pas admin, refuser
      const user = await prisma.user.findUnique({
        where: { id: req.userId! },
        select: { role: true }
      });

      if (user?.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ message: 'Accès refusé' });
      }
    }

    // Construction des filtres
    const where: any = { userId };

    if (status && status !== 'tous') {
      where.status = status as MobileMoneyStatus;
    }

    if (type && type !== 'tous') {
      where.type = type as MobileMoneyType;
    }

    if (search) {
      where.OR = [
        { id: { contains: search as string, mode: 'insensitive' } },
        { txHash: { contains: search as string, mode: 'insensitive' } },
        { phoneNumber: { contains: search as string, mode: 'insensitive' } },
        { referenceNumber: { contains: search as string, mode: 'insensitive' } },
        { cryptoAddress: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    // Compter le total
    const total = await prisma.mobileMoneyTransaction.count({ where });

    // Récupérer les transactions avec pagination
    const pageNum = parseInt(page as string);
    const perPageNum = parseInt(perPage as string);
    const skip = (pageNum - 1) * perPageNum;

    const transactions = await prisma.mobileMoneyTransaction.findMany({
      where,
      skip,
      take: perPageNum,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true
          }
        }
      }
    });

    // Formater les données pour le frontend
    const formattedTransactions = transactions.map(t => ({
      id: hashToNumber(t.id),
      userId: t.userId,
      user: t.user.username,
      type: mapMobileMoneyType(t.type),
      montant: t.amount.toString(),
      devise: 'MGA',
      status: mapMobileMoneyStatus(t.status),
      date: t.createdAt.toISOString(),
      description: `Mobile Money ${t.provider} - ${t.type} - ${t.cryptoAmount} ${t.cryptoCurrency}`,
      reference: t.referenceNumber || t.id.substring(0, 10).toUpperCase(),
      
      // Champs spécifiques MobileMoneyTransaction
      phoneNumber: t.phoneNumber,
      provider: t.provider,
      cryptoAmount: t.cryptoAmount.toString(),
      cryptoCurrency: t.cryptoCurrency,
      cryptoAddress: t.cryptoAddress,
      walletType: t.walletType,
      txHash: t.txHash,
      referenceNumber: t.referenceNumber,
      proofImage: t.proofImage,
      adminNotes: t.adminNotes,
      
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString()
    }));

    res.json({
      transactions: formattedTransactions,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / perPageNum)
    });
  } catch (error) {
    console.error('Error fetching user mobile money transactions:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des transactions' });
  }
};