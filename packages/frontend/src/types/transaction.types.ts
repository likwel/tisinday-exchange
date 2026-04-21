// src/types/transaction.types.ts

export interface Transaction {
  id: number;
  userId: number;
  user?: string;              // Nom utilisateur (pour admin)
  type: TransactionType;
  montant: string;
  devise: string;
  status: StatusType;
  date: string;               // ISO format
  description: string;
  reference: string;
  createdAt?: string;
  updatedAt?: string;
}

// src/types/transaction.types.ts
export type StatusType = 'en_attente' | 'validee' | 'rejetee' | 'annulee' | 'en_cours'  | 'confirmed' ;
export type TransactionType = 'depot' | 'retrait' | 'achat' | 'vente' | 'transfert';

export interface TransactionFilters {
  search?: string;
  status?: StatusType | 'tous';
  type?: TransactionType | 'tous';
  dateFrom?: string;
  dateTo?: string;
}

export interface PaginationParams {
  page: number;
  perPage: number;
}

export interface TransactionResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  totalPages: number;
}

export interface BulkActionRequest {
  ids: number[];
}

export interface BulkActionResponse {
  success: boolean;
  count: number;
  message: string;
}