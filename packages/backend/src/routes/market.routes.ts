import { Router } from 'express';
import * as marketController from '../controllers/market.controller';

const router = Router();

router.get('/prices', marketController.getMarketPrices);
router.get('/prices/:base/:quote', marketController.getMarketPrice);

export default router;
