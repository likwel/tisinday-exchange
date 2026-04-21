// src/services/transaction.service.ts

import { api } from './api';
import {
  Transaction,
  TransactionFilters,
  TransactionResponse,
  PaginationParams,
  BulkActionRequest,
  BulkActionResponse
} from '../types/transaction.types';

// ════════════════════════════════════════════════════════════════
// SERVICE UTILISATEUR
// ════════════════════════════════════════════════════════════════

export const transactionService = {
  /**
   * GET /api/transactions/user/:userId
   * Récupérer les transactions d'un utilisateur
   */
  getUserTransactions: async (
    userId: number | string,
    filters?: TransactionFilters,
    pagination?: PaginationParams
  ): Promise<TransactionResponse> => {
    const params: any = {};
    
    if (filters?.search) params.search = filters.search;
    if (filters?.status && filters.status !== 'tous') params.status = filters.status;
    if (filters?.type && filters.type !== 'tous') params.type = filters.type;
    if (filters?.dateFrom) params.dateFrom = filters.dateFrom;
    if (filters?.dateTo) params.dateTo = filters.dateTo;
    if (pagination?.page) params.page = pagination.page;
    if (pagination?.perPage) params.perPage = pagination.perPage;

    const response = await api.get(`/transactions/user/${userId}`, { params });
    return response.data;
  },

  /**
   * GET /api/transactions/:id
   * Récupérer une transaction par ID
   */
  getTransactionById: async (id: number | string): Promise<Transaction> => {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  /**
   * GET /api/transactions/user/:userId/export
   * Exporter les transactions en CSV
   */
  exportTransactionsCSV: async (userId: number | string): Promise<Blob> => {
    const response = await api.get(`/transactions/user/${userId}/export`, {
      responseType: 'blob'
    });
    return response.data;
  },

  async getUserMobileMoneyTransactions(
    userId: string,
    filters?: {
      search?: string;
      status?: string;
      type?: string;
    },
    pagination?: {
      page?: number;
      perPage?: number;
    }
  ) {
    const params = new URLSearchParams();
    
    if (filters?.search) params.append('search', filters.search);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.type) params.append('type', filters.type);
    if (pagination?.page) params.append('page', pagination.page.toString());
    if (pagination?.perPage) params.append('perPage', pagination.perPage.toString());

    const response = await api.get(`/transactions/mobile-money/user/${userId}?${params.toString()}`);
    return response.data;
  },

};

// ════════════════════════════════════════════════════════════════
// SERVICE ADMIN
// ════════════════════════════════════════════════════════════════

export const adminTransactionService = {
  /**
   * GET /api/admin/transactions
   * Récupérer toutes les transactions (ADMIN uniquement)
   */
  getAllTransactionsOld: async (
    filters?: TransactionFilters,
    pagination?: PaginationParams
  ): Promise<TransactionResponse> => {
    const params: any = {};
    
    if (filters?.search) params.search = filters.search;
    if (filters?.status && filters.status !== 'tous') params.status = filters.status;
    if (filters?.type && filters.type !== 'tous') params.type = filters.type;
    if (filters?.dateFrom) params.dateFrom = filters.dateFrom;
    if (filters?.dateTo) params.dateTo = filters.dateTo;
    if (pagination?.page) params.page = pagination.page;
    if (pagination?.perPage) params.perPage = pagination.perPage;

    const response = await api.get('/admin/transactions', { params });
    return response.data;
  },

  // ════════════════════════════════════════════════════════════════
  // ROUTES ADMIN
  // ════════════════════════════════════════════════════════════════
  
  async getAllTransactions(
    filters?: {
      search?: string;
      status?: string;
      type?: string;
    },
    pagination?: {
      page?: number;
      perPage?: number;
    }
  ) {
    const params = new URLSearchParams();
    
    if (filters?.search) params.append('search', filters.search);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.type) params.append('type', filters.type);
    if (pagination?.page) params.append('page', pagination.page.toString());
    if (pagination?.perPage) params.append('perPage', pagination.perPage.toString());

    // ✅ L'URL correcte est /transactions/admin/all
    const response = await api.get(`/transactions/admin/all?${params.toString()}`);
    return response.data;
  },

  async bulkValidateTransactions(ids: number[]) {
    const response = await api.post('/transactions/admin/bulk-validate', { ids });
    return response.data;
  },

  async bulkRejectTransactions(ids: number[]) {
    const response = await api.post('/transactions/admin/bulk-reject', { ids });
    return response.data;
  },

  /**
   * POST /api/admin/transactions/:id/validate
   * Valider une transaction
   */
  validateTransaction: async (id: number | string): Promise<Transaction> => {
    const response = await api.post(`/admin/transactions/${id}/validate`);
    return response.data;
  },

  /**
   * POST /api/admin/transactions/:id/reject
   * Rejeter une transaction
   */
  rejectTransaction: async (id: number | string): Promise<Transaction> => {
    const response = await api.post(`/admin/transactions/${id}/reject`);
    return response.data;
  },

  /**
   * POST /api/admin/transactions/bulk-validate
   * Valider plusieurs transactions
   */
  bulkValidate: async (ids: number[]): Promise<BulkActionResponse> => {
    const response = await api.post('/admin/transactions/bulk-validate', { ids } as BulkActionRequest);
    return response.data;
  },

  /**
   * POST /api/admin/transactions/bulk-reject
   * Rejeter plusieurs transactions
   */
  bulkReject: async (ids: number[]): Promise<BulkActionResponse> => {
    const response = await api.post('/admin/transactions/bulk-reject', { ids } as BulkActionRequest);
    return response.data;
  },

  /**
   * GET /api/admin/transactions/export
   * Exporter toutes les transactions en CSV (ADMIN)
   */
  exportAllTransactionsCSV: async (): Promise<Blob> => {
    const response = await api.get('/admin/transactions/export', {
      responseType: 'blob'
    });
    return response.data;
  }
};
