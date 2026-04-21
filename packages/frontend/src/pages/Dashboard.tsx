import { useEffect, useState } from 'react';
import { walletService, marketService } from '../services/api';
import { TrendingUp, TrendingDown, Wallet, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [wallets, setWallets] = useState<any[]>([]);
  const [prices, setPrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [walletsRes, pricesRes] = await Promise.all([
        walletService.getWallets(),
        marketService.getPrices(),
      ]);

      setWallets(walletsRes.data.data);
      setPrices(pricesRes.data.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = wallets.reduce((sum, w) => sum + w.balance, 0);

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Solde total</p>
              <p className="text-2xl font-bold text-white mt-1">
                ${totalBalance.toFixed(2)}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Wallet className="text-primary" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Marchés actifs</p>
              <p className="text-2xl font-bold text-white mt-1">{prices.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Activity className="text-green-500" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Portefeuilles</p>
              <p className="text-2xl font-bold text-white mt-1">{wallets.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-blue-500" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Wallets */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Mes portefeuilles</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {wallets.map((wallet) => (
              <div
                key={wallet.id}
                className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{wallet.currency[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">{wallet.currency}</p>
                    <p className="text-sm text-slate-400">
                      {wallet.balance.toFixed(8)} {wallet.currency}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-white">
                    ${(wallet.balance * 1000).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Markets */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Marchés</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">
                  Paire
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  Prix
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  24h
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">
                  Volume
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {prices.map((price) => (
                <tr key={price.id} className="hover:bg-slate-700/30">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-white font-medium">
                      {price.baseCurrency}/{price.quoteCurrency}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-white">
                    ${price.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span
                      className={`flex items-center justify-end space-x-1 ${
                        price.change24h >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}
                    >
                      {price.change24h >= 0 ? (
                        <TrendingUp size={16} />
                      ) : (
                        <TrendingDown size={16} />
                      )}
                      <span>{Math.abs(price.change24h).toFixed(2)}%</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-slate-400">
                    ${price.volume24h.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
