// src/routes/transaction.routes.ts

import { Router } from 'express';
import {
  getUserTransactions,
  getTransactionById,
  exportUserTransactions,
  getAllTransactions,
  validateTransaction,
  rejectTransaction,
  bulkValidateTransactions,
  bulkRejectTransactions,
  exportAllTransactions,
  getUserMobileMoneyTransactions,
} from '../controllers/transaction.controller';
import { authenticate, isAdmin } from '../middleware/auth.middleware';

const router = Router();

// ════════════════════════════════════════════════════════════════
// ROUTES UTILISATEUR (nécessite authentification)
// ════════════════════════════════════════════════════════════════

// GET /api/transactions/user/:userId - Liste des transactions d'un user
router.get('/user/:userId', authenticate, getUserTransactions);

// GET /api/transactions/:id - Détails d'une transaction
router.get('/:id', authenticate, getTransactionById);

// GET /api/transactions/user/:userId/export - Export CSV user
router.get('/user/:userId/export', authenticate, exportUserTransactions);
router.get('/mobile-money/user/:userId', authenticate, getUserMobileMoneyTransactions); // ✅ Nouvelle route

// ════════════════════════════════════════════════════════════════
// ROUTES ADMIN (nécessite authentification + rôle SUPER_ADMIN)
// ════════════════════════════════════════════════════════════════

// GET /api/admin/transactions - Toutes les transactions
router.get('/admin/all', authenticate, isAdmin, getAllTransactions);

// POST /api/admin/transactions/:id/validate - Valider une transaction
router.post('/admin/transactions/:id/validate', authenticate, isAdmin, validateTransaction);

// POST /api/admin/transactions/:id/reject - Rejeter une transaction
router.post('/admin/transactions/:id/reject', authenticate, isAdmin, rejectTransaction);

// POST /api/admin/transactions/bulk-validate - Validation groupée
router.post('/admin/transactions/bulk-validate', authenticate, isAdmin, bulkValidateTransactions);

// POST /api/admin/transactions/bulk-reject - Rejet groupé
router.post('/admin/transactions/bulk-reject', authenticate, isAdmin, bulkRejectTransactions);

// GET /api/admin/transactions/export - Export CSV complet
router.get('/admin/transactions/export', authenticate, isAdmin, exportAllTransactions);

export default router;