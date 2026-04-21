
import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.middleware';
import * as mobileMoneyController from '../controllers/mobilemoney.controller';

const router = Router();

router.use(authenticate);

router.post(
  '/deposit',
  [
    body('provider').isIn(['MVOLA', 'ORANGE_MONEY', 'AIRTEL_MONEY']),
    body('amount').isFloat({ min: 1000 }),
    body('phoneNumber').notEmpty(),
    body('cryptoCurrency').notEmpty(),
    body('cryptoAddress').isLength({ min: 20 }),     // NOUVEAU
    body('walletType').notEmpty() 
  ],
  mobileMoneyController.createDeposit
);

router.post(
  '/withdrawal',
  [
    body('provider').isIn(['MVOLA', 'ORANGE_MONEY', 'AIRTEL_MONEY']),
    body('cryptoAmount').isFloat({ min: 0 }),
    body('phoneNumber').notEmpty(),
    body('cryptoCurrency').notEmpty(),
    body('cryptoAddress').isLength({ min: 20 }),     // NOUVEAU
    body('walletType').notEmpty() 
  ],
  mobileMoneyController.createWithdrawal
);

router.post(
  '/:transactionId/proof',
  [
    body('proofImage').optional(),
    body('referenceNumber').optional(),
    body('txHash').optional() 
  ],
  mobileMoneyController.uploadProof
);

router.get('/transactions', mobileMoneyController.getTransactions);
router.get('/rates', mobileMoneyController.getExchangeRates);
router.get('/accounts', mobileMoneyController.getMobileMoneyAccounts);
router.delete('/:transactionId', mobileMoneyController.cancelTransaction);

export default router;