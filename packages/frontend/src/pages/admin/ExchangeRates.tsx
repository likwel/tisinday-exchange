
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, DollarSign, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';

interface ExchangeRate {
  id: string;
  cryptoCurrency: string;
  rateInMGA: number;
  updatedAt: string;
}

export default function ExchangeRates() {
  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRate, setEditingRate] = useState<ExchangeRate | null>(null);
  const [formData, setFormData] = useState({
    cryptoCurrency: '',
    rateInMGA: ''
  });

  useEffect(() => {
    loadRates();
  }, []);

  const loadRates = async () => {
    try {
      const res = await api.get('/admin/exchange-rates');
      setRates(res.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingRate) {
        await api.put(`/admin/exchange-rates/${editingRate.id}`, {
          rateInMGA: parseFloat(formData.rateInMGA)
        });
        toast.success('Taux mis à jour');
      } else {
        await api.post('/admin/exchange-rates', {
          cryptoCurrency: formData.cryptoCurrency,
          rateInMGA: parseFloat(formData.rateInMGA)
        });
        toast.success('Taux créé');
      }

      setShowModal(false);
      setFormData({ cryptoCurrency: '', rateInMGA: '' });
      setEditingRate(null);
      loadRates();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (rate: ExchangeRate) => {
    setEditingRate(rate);
    setFormData({
      cryptoCurrency: rate.cryptoCurrency,
      rateInMGA: rate.rateInMGA.toString()
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce taux de change ?')) return;

    try {
      await api.delete(`/admin/exchange-rates/${id}`);
      toast.success('Taux supprimé');
      loadRates();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur');
    }
  };

  const openCreateModal = () => {
    setEditingRate(null);
    setFormData({ cryptoCurrency: '', rateInMGA: '' });
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
            <TrendingUp className="text-primary" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Taux de Change</h1>
            <p className="text-slate-400">Gérer les taux crypto ↔ MGA</p>
          </div>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition"
        >
          <Plus size={20} />
          <span>Nouveau taux</span>
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Chargement...</div>
      ) : (
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  Crypto
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  Taux (MGA)
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  1 MGA =
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  Mis à jour
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {rates.map((rate) => (
                <tr key={rate.id} className="hover:bg-slate-700/30">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="text-primary" size={20} />
                      <span className="text-white font-medium">{rate.cryptoCurrency}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="text-white font-bold">
                      {rate.rateInMGA.toLocaleString()} MGA
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-slate-400">
                    {(1 / rate.rateInMGA).toFixed(8)} {rate.cryptoCurrency}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-slate-400 text-sm">
                    {new Date(rate.updatedAt).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(rate)}
                        className="p-2 hover:bg-slate-700 rounded transition"
                      >
                        <Edit2 className="text-blue-500" size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(rate.id)}
                        className="p-2 hover:bg-slate-700 rounded transition"
                      >
                        <Trash2 className="text-red-500" size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {rates.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              Aucun taux de change configuré
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingRate ? 'Modifier le taux' : 'Nouveau taux de change'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Crypto-monnaie
                </label>
                <input
                  type="text"
                  value={formData.cryptoCurrency}
                  onChange={(e) => setFormData({ ...formData, cryptoCurrency: e.target.value.toUpperCase() })}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white uppercase"
                  placeholder="BTC, ETH, USDT..."
                  disabled={!!editingRate}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Taux en MGA (1 {formData.cryptoCurrency || 'CRYPTO'} = ? MGA)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.rateInMGA}
                  onChange={(e) => setFormData({ ...formData, rateInMGA: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white"
                  placeholder="5000"
                  required
                />
              </div>

              {formData.rateInMGA && (
                <div className="bg-slate-700/50 rounded-lg p-3">
                  <p className="text-xs text-slate-400 mb-1">Aperçu :</p>
                  <p className="text-white">
                    1 {formData.cryptoCurrency || 'CRYPTO'} = {parseFloat(formData.rateInMGA).toLocaleString()} MGA
                  </p>
                  <p className="text-white">
                    1 MGA = {(1 / parseFloat(formData.rateInMGA || '1')).toFixed(8)} {formData.cryptoCurrency || 'CRYPTO'}
                  </p>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-slate-600 text-white rounded-lg hover:bg-slate-700 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg transition disabled:opacity-50"
                >
                  {loading ? 'Enregistrement...' : editingRate ? 'Mettre à jour' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}