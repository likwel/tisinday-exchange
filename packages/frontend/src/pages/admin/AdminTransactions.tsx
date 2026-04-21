// src/pages/admin/AdminTransactions.tsx

import { useState, useEffect } from 'react';
import { Search, Filter, Download, CheckCircle, XCircle, Eye, RefreshCw } from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store';
import { adminTransactionService } from '../../services/transaction.service';
import { Transaction, StatusType, TransactionType } from '../../types/transaction.types';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function AdminTransactions() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusType | 'tous'>('tous');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'tous'>('tous');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedTransactions, setSelectedTransactions] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Vérification des permissions
  useEffect(() => {
    if (user?.role !== 'SUPER_ADMIN') {
      toast.error('Accès refusé : réservé aux administrateurs');
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Chargement des données
  useEffect(() => {
    if (user?.role === 'SUPER_ADMIN') {
      loadTransactions();
    }
  }, [user?.role, currentPage, statusFilter, typeFilter, searchTerm]);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const data = await adminTransactionService.getAllTransactions(
        {
          search: searchTerm || undefined,
          status: statusFilter !== 'tous' ? statusFilter : undefined,
          type: typeFilter !== 'tous' ? typeFilter : undefined
        },
        {
          page: currentPage,
          perPage: itemsPerPage
        }
      );
      
      setTransactions(data.transactions);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors du chargement des transactions');
    } finally {
      setLoading(false);
    }
  };

  // Actions
  const handleValidate = async (id: number) => {
    try {
      const updatedTransaction = await adminTransactionService.validateTransaction(id);
      
      setTransactions(prev => prev.map(t => 
        t.id === id ? updatedTransaction : t
      ));
      
      toast.success(`Transaction #${id} validée avec succès`);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors de la validation');
    }
  };

  const handleReject = async (id: number) => {
    try {
      const updatedTransaction = await adminTransactionService.rejectTransaction(id);
      
      setTransactions(prev => prev.map(t => 
        t.id === id ? updatedTransaction : t
      ));
      
      toast.success(`Transaction #${id} rejetée`);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors du rejet');
    }
  };

  const handleViewDetails = (transaction: Transaction) => {
    // TODO: Ouvrir une modale avec les détails
    toast(`Détails de ${transaction.reference}`, {
      icon: '👁️',
    });
  };

  const handleBulkAction = async (action: 'valider' | 'rejeter') => {
    if (selectedTransactions.length === 0) {
      toast.error('Veuillez sélectionner au moins une transaction');
      return;
    }

    try {
      const result = action === 'valider'
        ? await adminTransactionService.bulkValidate(selectedTransactions)
        : await adminTransactionService.bulkReject(selectedTransactions);

      toast.success(result.message || `${result.count} transaction(s) traitée(s)`);
      
      // Recharger les données
      await loadTransactions();
      setSelectedTransactions([]);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error(`Erreur lors de l'action groupée`);
    }
  };

  const toggleSelectTransaction = (id: number) => {
    setSelectedTransactions(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedTransactions.length === transactions.length) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(transactions.map(t => t.id));
    }
  };

  const handleExportCSV = async () => {
    try {
      const blob = await adminTransactionService.exportAllTransactionsCSV();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `all_transactions_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success('Export réussi');
    } catch (error) {
      toast.error('Erreur lors de l\'export');
    }
  };

  const getStatusColor = (status: StatusType): string => {
    const colors: Record<StatusType, string> = {
      en_attente: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
      validee: 'bg-green-500/10 text-green-400 border-green-500/30',
      confirmed: 'bg-green-500/10 text-green-400 border-green-700/30',
      rejetee: 'bg-red-500/10 text-red-400 border-red-500/30',
      annulee: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
      en_cours: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
    };
    return colors[status];
  };

  const getStatusLabel = (status: StatusType): string => {
    const labels: Record<StatusType, string> = {
      en_attente: 'En attente',
      validee: 'Validée',
      confirmed: 'Confirmé',
      rejetee: 'Rejetée',
      annulee: 'Annulée',
      en_cours: 'En cours'
    };
    return labels[status];
  };

  const getTypeLabel = (type: TransactionType): string => {
    const labels: Record<TransactionType, string> = {
      depot: 'Dépôt',
      retrait: 'Retrait',
      achat: 'Achat',
      vente: 'Vente',
      transfert: 'Transfert'
    };
    return labels[type];
  };

  // Stats calculées
  const stats = {
    total: total,
    enAttente: transactions.filter(t => t.status === 'en_attente').length,
    validees: transactions.filter(t => t.status === 'validee').length,
    rejetees: transactions.filter(t => t.status === 'rejetee').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Gestion des Transactions
        </h1>
        <p className="text-slate-400">
          Vue d'ensemble et gestion de toutes les transactions utilisateurs
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="text-sm text-slate-400 mb-1">Total</div>
          <div className="text-2xl font-bold text-primary">{stats.total}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="text-sm text-slate-400 mb-1">En attente</div>
          <div className="text-2xl font-bold text-yellow-400">{stats.enAttente}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="text-sm text-slate-400 mb-1">Validées</div>
          <div className="text-2xl font-bold text-green-400">{stats.validees}</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="text-sm text-slate-400 mb-1">Rejetées</div>
          <div className="text-2xl font-bold text-red-400">{stats.rejetees}</div>
        </div>
      </div>

      {/* Recherche et filtres */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher par utilisateur, référence..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg hover:bg-slate-600 text-white transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">Filtres</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">Exporter</span>
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Statut
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as StatusType | 'tous');
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="tous">Tous les statuts</option>
                <option value="en_attente">En attente</option>
                <option value="validee">Validée</option>
                <option value="rejetee">Rejetée</option>
                <option value="annulee">Annulée</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Type de transaction
              </label>
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value as TransactionType | 'tous');
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="tous">Tous les types</option>
                <option value="depot">Dépôt</option>
                <option value="retrait">Retrait</option>
                <option value="achat">Achat</option>
                <option value="vente">Vente</option>
                <option value="transfert">Transfert</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Actions groupées */}
      {selectedTransactions.length > 0 && (
        <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-primary font-medium">
            <strong>{selectedTransactions.length}</strong> transaction(s) sélectionnée(s)
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleBulkAction('valider')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              Valider tout
            </button>
            <button
              onClick={() => handleBulkAction('rejeter')}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Rejeter tout
            </button>
          </div>
        </div>
      )}

      {/* Tableau */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50 border-b border-slate-700">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedTransactions.length === transactions.length && transactions.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-600 bg-slate-700 text-primary focus:ring-primary focus:ring-offset-slate-800"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Référence</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Utilisateur</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Type</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Montant</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Statut</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedTransactions.includes(transaction.id)}
                      onChange={() => toggleSelectTransaction(transaction.id)}
                      className="rounded border-slate-600 bg-slate-700 text-primary focus:ring-primary focus:ring-offset-slate-800"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-white">
                    {transaction.reference}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-white">{transaction.user || `User #${transaction.userId}`}</div>
                    <div className="text-xs text-slate-400">ID: {transaction.userId}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300">{getTypeLabel(transaction.type)}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-white">
                    {transaction.montant} {transaction.devise}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-400">
                    {new Date(transaction.date).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(transaction.status)}`}>
                      {getStatusLabel(transaction.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(transaction)}
                        className="p-1.5 text-primary hover:bg-primary/10 rounded transition-colors"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {transaction.status === 'en_attente' && (
                        <>
                          <button
                            onClick={() => handleValidate(transaction.id)}
                            className="p-1.5 text-green-400 hover:bg-green-500/10 rounded transition-colors"
                            title="Valider"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleReject(transaction.id)}
                            className="p-1.5 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                            title="Rejeter"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-400">
            Page {currentPage} sur {totalPages} ({total} transactions)
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-slate-700 border border-slate-600 rounded hover:bg-slate-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Préc.
            </button>
            <div className="flex gap-1">
              {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 rounded transition-colors ${
                      currentPage === pageNum
                        ? 'bg-primary text-white'
                        : 'bg-slate-700 border border-slate-600 hover:bg-slate-600 text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-slate-700 border border-slate-600 rounded hover:bg-slate-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Suiv.
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}