// src/pages/UserTransactions.tsx

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Eye, RefreshCw, ArrowUpRight, ArrowDownLeft, Smartphone, Wallet } from 'lucide-react';
import { useAuthStore } from '../stores/auth.store';
import { transactionService } from '../services/transaction.service';
import { Transaction, StatusType, TransactionType } from '../types/transaction.types';
import toast from 'react-hot-toast';

// Interface étendue pour MobileMoneyTransaction
interface MobileMoneyTransaction extends Transaction {
  phoneNumber?: string;
  provider?: string;
  cryptoAmount?: string;
  cryptoCurrency?: string;
  cryptoAddress?: string;
  walletType?: string;
  referenceNumber?: string;
  proofImage?: string;
  adminNotes?: string;
}

export default function UserTransactions() {
  const { user } = useAuthStore();
  const [transactions, setTransactions] = useState<MobileMoneyTransaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<MobileMoneyTransaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusType | 'tous'>('tous');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'tous'>('tous');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  console.log(user);

  useEffect(() => {
    if (user?.id) {
      loadTransactions();
    }
  }, [user?.id, currentPage, statusFilter, typeFilter, searchTerm]);

  const loadTransactions = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      const data = await transactionService.getUserMobileMoneyTransactions(
        user.id,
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
      setFilteredTransactions(data.transactions);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors du chargement des transactions');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (transaction: MobileMoneyTransaction) => {
    try {
      const details = await transactionService.getTransactionById(transaction.id);
      // TODO: Ouvrir une modale avec les détails
      toast(`Détails: ${details.reference}`, {
        icon: '👁️',
      });
    } catch (error) {
      toast.error('Erreur lors du chargement des détails');
    }
  };

  const handleExportCSV = async () => {
    if (!user?.id) return;

    try {
      const blob = await transactionService.exportTransactionsCSV(Number(user.id));
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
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
    return colors[status] || 'bg-slate-500/10 text-slate-400 border-slate-500/30';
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
    return labels[status] || status;
  };

  const getTypeLabel = (type: TransactionType): string => {
    const labels: Record<TransactionType, string> = {
      depot: 'Dépôt',
      retrait: 'Retrait',
      achat: 'Achat Crypto',
      vente: 'Vente Crypto',
      transfert: 'Transfert'
    };
    return labels[type];
  };

  const getTypeIcon = (type: TransactionType) => {
    if (type === 'depot' || type === 'achat') {
      return <ArrowDownLeft className="w-4 h-4 text-green-400" />;
    }
    return <ArrowUpRight className="w-4 h-4 text-red-400" />;
  };

  const getProviderLogo = (provider?: string) => {
    // Retourner un logo ou icône selon le provider
    return <Smartphone className="w-4 h-4 text-primary" />;
  };

  // Stats calculées depuis l'API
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
          Mes Transactions
        </h1>
        <p className="text-slate-400">
          Historique de vos transactions crypto via Mobile Money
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
              placeholder="Rechercher par référence, téléphone..."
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
                <option value="en_cours">En cours</option>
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
                <option value="depot">Dépôt Mobile Money</option>
                <option value="retrait">Retrait Mobile Money</option>
                <option value="achat">Achat Crypto</option>
                <option value="vente">Vente Crypto</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Liste des transactions */}
      <div className="space-y-3">
        {filteredTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="bg-slate-800 border border-slate-700 rounded-lg p-2 hover:bg-slate-700/50 transition-colors"
          >
            <div className="bg-slate-800 rounded-lg overflow-hidden hover:bg-slate-700/50 transition-colors">
  {/* Desktop - Layout horizontal */}
  <div className="hidden lg:block p-4">
    <div className="flex items-center justify-between gap-4">
      {/* Left */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="flex-shrink-0 p-2 bg-slate-700 rounded-lg">
          {getTypeIcon(transaction.type)}
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-white font-medium">{getTypeLabel(transaction.type)}</h3>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(transaction.status)}`}>
              {getStatusLabel(transaction.status)}
            </span>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {transaction.cryptoAmount && transaction.cryptoCurrency && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-lg text-sm">
                <Wallet className="w-4 h-4 text-primary" />
                <span className="text-white font-semibold">
                  {transaction.cryptoAmount} {transaction.cryptoCurrency}
                </span>
              </div>
            )}

            {transaction.provider && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-700/50 border border-slate-600 rounded-md text-xs">
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-300">{transaction.provider}</span>
                {transaction.phoneNumber && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 font-mono">{transaction.phoneNumber}</span>
                  </>
                )}
              </div>
            )}
            {transaction.referenceNumber && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-700/50 border border-slate-600 rounded-md text-xs">
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-300">Réf : </span>
                {transaction.referenceNumber && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 font-mono">{(transaction.referenceNumber || transaction.reference).slice(-8).toUpperCase()}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="text-right space-y-1">
          <div className={`text-lg font-bold whitespace-nowrap ${
            transaction.type === 'depot' || transaction.type === 'achat' ? 'text-green-400' : 'text-red-400'
          }`}>
            {transaction.type === 'depot' || transaction.type === 'achat' ? '+' : '-'}
            {transaction.montant} {transaction.devise}
          </div>
          <div className="text-xs text-slate-400">
            {new Date(transaction.date).toLocaleDateString('fr-FR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
        <button
          onClick={() => handleViewDetails(transaction)}
          className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
        >
          <Eye className="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>

  {/* Mobile & Tablet - Layout vertical */}
  <div className="lg:hidden">
    {/* Header cliquable */}
    <div 
      className="p-4 cursor-pointer"
      onClick={() => handleViewDetails(transaction)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-700 rounded-lg">
            {getTypeIcon(transaction.type)}
          </div>
          <div>
            <h3 className="text-white font-medium text-sm mb-1">
              {getTypeLabel(transaction.type)}
            </h3>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(transaction.status)}`}>
              {getStatusLabel(transaction.status)}
            </span>
          </div>
        </div>
        <Eye className="w-5 h-5 text-primary flex-shrink-0" />
      </div>

      {/* Montant principal */}
      <div className="bg-slate-700/50 rounded-lg p-3 mb-3">
        {transaction.cryptoAmount && transaction.cryptoCurrency && (
          <div className="flex items-baseline justify-between mb-2">
            <div className="flex items-baseline gap-2">
              <span className={`text-xl font-bold ${
                transaction.type === 'depot' || transaction.type === 'achat' ? 'text-green-400' : 'text-red-400'
              }`}>
                {transaction.type === 'depot' || transaction.type === 'achat' ? '+' : '-'}
                {transaction.cryptoAmount}
              </span>
              <span className="text-sm font-semibold text-primary">
                {transaction.cryptoCurrency}
              </span>
            </div>
            <Wallet className="w-4 h-4 text-primary" />
          </div>
        )}
        <div className="text-sm text-slate-400">
          ≈ {transaction.montant} {transaction.devise}
        </div>
      </div>

      {/* Info complémentaires */}
      <div className="space-y-2">
        {transaction.provider && (
          <div className="flex items-center gap-2 text-xs">
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-300">{transaction.provider}</span>
            {transaction.phoneNumber && (
              <>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400 font-mono">{transaction.phoneNumber}</span>
              </>
            )}
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            {new Date(transaction.date).toLocaleDateString('fr-FR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
          <span className="font-mono">
            #Réf : {(transaction.referenceNumber || transaction.reference).slice(-8).toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  </div>
</div>
          </div>
        ))}

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12 bg-slate-800 border border-slate-700 rounded-lg">
            <Smartphone className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">Aucune transaction trouvée</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800 border border-slate-700 rounded-lg p-4">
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
                    className={`px-3 py-1 rounded transition-colors ${currentPage === pageNum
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
      )}
    </div>
  );
}