export interface User {
  id: string;
  email: string;
  username: string;
  twoFactorEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Wallet {
  id: string;
  userId: string;
  currency: string;
  balance: number;
  locked: number;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRADE';
  currency: string;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  type: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  baseCurrency: string;
  quoteCurrency: string;
  amount: number;
  price?: number;
  status: 'OPEN' | 'FILLED' | 'CANCELLED';
  createdAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  twoFactorCode?: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface CreateOrderRequest {
  type: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  baseCurrency: string;
  quoteCurrency: string;
  amount: number;
  price?: number;
}
