
import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.middleware';
import { isSuperAdmin } from '../middleware/admin.middleware';
import * as adminController from '../controllers/admin.controller';

const router = Router();

// Toutes les routes nécessitent l'authentification + super admin
router.use(authenticate);
router.use(isSuperAdmin);

// ===== EXCHANGE RATES =====
router.get('/exchange-rates', adminController.getExchangeRates);

router.post(
  '/exchange-rates',
  [
    body('cryptoCurrency').notEmpty(),
    body('rateInMGA').isFloat({ min: 0 })
  ],
  adminController.createExchangeRate
);

router.put(
  '/exchange-rates/:id',
  [body('rateInMGA').isFloat({ min: 0 })],
  adminController.updateExchangeRate
);

router.delete('/exchange-rates/:id', adminController.deleteExchangeRate);

// ===== TISINDAY ADDRESSES =====
router.get('/tisinday-addresses', adminController.getTisindayAddresses);

router.post(
  '/tisinday-addresses',
  [
    body('cryptoCurrency').notEmpty(),
    body('address').notEmpty(),
    body('network').optional()
  ],
  adminController.createTisindayAddress
);

router.put('/tisinday-addresses/:id', adminController.updateTisindayAddress);
router.delete('/tisinday-addresses/:id', adminController.deleteTisindayAddress);

// ===== MOBILE MONEY ACCOUNTS =====
router.get('/mobile-money-accounts', adminController.getMobileMoneyAccounts);

router.post(
  '/mobile-money-accounts',
  [
    body('provider').isIn(['MVOLA', 'ORANGE_MONEY', 'AIRTEL_MONEY']),
    body('phoneNumber').notEmpty(),
    body('accountName').notEmpty()
  ],
  adminController.createMobileMoneyAccount
);

router.put('/mobile-money-accounts/:id', adminController.updateMobileMoneyAccount);
router.delete('/mobile-money-accounts/:id', adminController.deleteMobileMoneyAccount);

export default router;