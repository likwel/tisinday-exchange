import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/auth.routes';
import walletRoutes from './routes/wallet.routes';
import orderRoutes from './routes/order.routes';
import marketRoutes from './routes/market.routes';
import { errorHandler } from './middleware/error.middleware';

import mobileMoneyRoutes from './routes/mobilemoney.routes';
import adminRoutes from './routes/admin.routes';

import transactionRoutes from './routes/transaction.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.set('trust proxy', 1);
// Security middleware
app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    const allowed: string[] = [
      process.env.FRONTEND_URL ?? '',
      'http://localhost:5173',
      'http://localhost:3000',
      'https://lavina-nongrieving-gabriella.ngrok-free.dev',
    ].filter(Boolean) as string[];

    if (!origin || allowed.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS bloqué : ${origin}`));
    }
  },
  methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control', 'Accept'],
  exposedHeaders: ['Content-Type'],
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limite chaque IP à 100 requêtes par windowMs
});
app.use('/api/', limiter);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/wallets', walletRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/markets', marketRoutes);
app.use('/api/mobile-money', mobileMoneyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/transactions', transactionRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Tisinday Exchange API démarré sur le port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
});
