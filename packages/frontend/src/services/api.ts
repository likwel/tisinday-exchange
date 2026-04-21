import axios from 'axios';
import { useAuthStore } from '../stores/auth.store';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur de requête pour ajouter le token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur de réponse pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Ne pas rediriger si on est déjà sur /login ou /register
    const isAuthRoute = ['/auth/login', '/auth/register'].some(route => 
      error.config?.url?.includes(route)
    );

    if (error.response?.status === 401 && !isAuthRoute) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

// ════════════════════════════════════════════════════════════════
// AUTH SERVICE
// ════════════════════════════════════════════════════════════════

export const authService = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  enable2FA: () => api.post('/auth/2fa/enable'),
  verify2FA: (code: string) => api.post('/auth/2fa/verify', { code }),
};

// ════════════════════════════════════════════════════════════════
// WALLET SERVICE
// ════════════════════════════════════════════════════════════════

export const walletService = {
  getWallets: () => api.get('/wallets'),
  getWallet: (currency: string) => api.get(`/wallets/${currency}`),
  getTransactions: (params?: any) => api.get('/wallets/transactions/history', { params }),
};

// ════════════════════════════════════════════════════════════════
// ORDER SERVICE
// ════════════════════════════════════════════════════════════════

export const orderService = {
  createOrder: (data: any) => api.post('/orders', data),
  getOrders: (params?: any) => api.get('/orders', { params }),
  cancelOrder: (orderId: string) => api.delete(`/orders/${orderId}`),
};

// ════════════════════════════════════════════════════════════════
// MARKET SERVICE
// ════════════════════════════════════════════════════════════════

export const marketService = {
  getPrices: () => api.get('/markets/prices'),
  getPrice: (base: string, quote: string) => api.get(`/markets/prices/${base}/${quote}`),
};

// ════════════════════════════════════════════════════════════════
// TRANSACTION SERVICE (UTILISATEUR)
// ════════════════════════════════════════════════════════════════

export const transactionService = {
  /**
   * GET /api/transactions/user/:userId
   * Récupérer les transactions d'un utilisateur
   */
  getUserTransactions: (userId: number | string, params?: any) => 
    api.get(`/transactions/user/${userId}`, { params }),

  /**
   * GET /api/transactions/:id
   * Récupérer une transaction par ID
   */
  getTransactionById: (id: number | string) => 
    api.get(`/transactions/${id}`),

  /**
   * GET /api/transactions/user/:userId/export
   * Exporter les transactions en CSV
   */
  exportTransactionsCSV: (userId: number | string) => 
    api.get(`/transactions/user/${userId}/export`, { responseType: 'blob' }),
};

// ════════════════════════════════════════════════════════════════
// ADMIN TRANSACTION SERVICE
// ════════════════════════════════════════════════════════════════

export const adminTransactionService = {
  /**
   * GET /api/admin/transactions
   * Récupérer toutes les transactions (ADMIN uniquement)
   */
  getAllTransactions: (params?: any) => 
    api.get('/admin/transactions', { params }),

  /**
   * POST /api/admin/transactions/:id/validate
   * Valider une transaction
   */
  validateTransaction: (id: number | string) => 
    api.post(`/admin/transactions/${id}/validate`),

  /**
   * POST /api/admin/transactions/:id/reject
   * Rejeter une transaction
   */
  rejectTransaction: (id: number | string) => 
    api.post(`/admin/transactions/${id}/reject`),

  /**
   * POST /api/admin/transactions/bulk-validate
   * Valider plusieurs transactions
   */
  bulkValidate: (ids: number[]) => 
    api.post('/admin/transactions/bulk-validate', { ids }),

  /**
   * POST /api/admin/transactions/bulk-reject
   * Rejeter plusieurs transactions
   */
  bulkReject: (ids: number[]) => 
    api.post('/admin/transactions/bulk-reject', { ids }),

  /**
   * GET /api/admin/transactions/export
   * Exporter toutes les transactions en CSV
   */
  exportAllTransactionsCSV: () => 
    api.get('/admin/transactions/export', { responseType: 'blob' }),
};