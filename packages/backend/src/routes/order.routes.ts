import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.middleware';
import * as orderController from '../controllers/order.controller';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('type').isIn(['BUY', 'SELL']),
    body('orderType').isIn(['MARKET', 'LIMIT']),
    body('baseCurrency').notEmpty(),
    body('quoteCurrency').notEmpty(),
    body('amount').isFloat({ min: 0 })
  ],
  orderController.createOrder
);

router.get('/', orderController.getOrders);
router.delete('/:orderId', orderController.cancelOrder);

export default router;
