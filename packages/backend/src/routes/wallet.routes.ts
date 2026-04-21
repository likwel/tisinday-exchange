import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import * as walletController from '../controllers/wallet.controller';

const router = Router();

router.use(authenticate);

router.get('/', walletController.getWallets);
router.get('/:currency', walletController.getWalletByCurrency);
router.get('/transactions/history', walletController.getTransactions);

export default router;
