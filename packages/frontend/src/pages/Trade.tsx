import { useState, useEffect } from 'react';
import { orderService, marketService } from '../services/api';
import toast from 'react-hot-toast';

export default function Trade() {
  const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY');
  const [orderKind, setOrderKind] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [baseCurrency, setBaseCurrency] = useState('BTC');
  const [quoteCurrency, setQuoteCurrency] = useState('USDT');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [marketPrice, setMarketPrice] = useState<any>(null);

  useEffect(() => {
    loadMarketPrice();
  }, [baseCurrency, quoteCurrency]);

  const loadMarketPrice = async () => {
    try {
      const res = await marketService.getPrice(baseCurrency, quoteCurrency);
      setMarketPrice(res.data.data);
    } catch (error) {
      // Ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await orderService.createOrder({
        type: orderType,
        orderType: orderKind,
        baseCurrency,
        quoteCurrency,
        amount: parseFloat(amount),
        price: orderKind === 'LIMIT' ? parseFloat(price) : undefined,
      });

      toast.success('Ordre créé avec succès');
      setAmount('');
      setPrice('');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur lors de la création de l\'ordre');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Trading</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order form */}
        <div className="lg:col-span-2 bg-slate-800 rounded-lg border border-slate-700 p-6">
          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => setOrderType('BUY')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                orderType === 'BUY'
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Acheter
            </button>
            <button
              onClick={() => setOrderType('SELL')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                orderType === 'SELL'
                  ? 'bg-red-500 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Vendre
            </button>
          </div>

          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => setOrderKind('MARKET')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                orderKind === 'MARKET'
                  ? 'bg-primary text-white'
                  : 'bg-slate-700 text-slate-300'
              }`}
            >
              Marché
            </button>
            <button
              onClick={() => setOrderKind('LIMIT')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                orderKind === 'LIMIT'
                  ? 'bg-primary text-white'
                  : 'bg-slate-700 text-slate-300'
              }`}
            >
              Limite
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Crypto
                </label>
                <select
                  value={baseCurrency}
                  onChange={(e) => setBaseCurrency(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white"
                >
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                  <option value="BNB">BNB</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Contre
                </label>
                <select
                  value={quoteCurrency}
                  onChange={(e) => setQuoteCurrency(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white"
                >
                  <option value="USDT">USDT</option>
                  <option value="USD">USD</option>
                </select>
              </div>
            </div>

            {orderKind === 'LIMIT' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Prix limite
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white"
                  placeholder="0.00"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Montant ({baseCurrency})
              </label>
              <input
                type="number"
                step="0.00000001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white"
                placeholder="0.00"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 rounded-lg font-medium transition ${
                orderType === 'BUY'
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-red-500 hover:bg-red-600'
              } text-white disabled:opacity-50`}
            >
              {loading ? 'En cours...' : `${orderType === 'BUY' ? 'Acheter' : 'Vendre'} ${baseCurrency}`}
            </button>
          </form>
        </div>

        {/* Market info */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">
            {baseCurrency}/{quoteCurrency}
          </h3>
          {marketPrice && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-400">Prix actuel</p>
                <p className="text-2xl font-bold text-white">
                  ${marketPrice.price.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Variation 24h</p>
                <p
                  className={`text-lg font-medium ${
                    marketPrice.change24h >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {marketPrice.change24h >= 0 ? '+' : ''}
                  {marketPrice.change24h.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Volume 24h</p>
                <p className="text-lg font-medium text-white">
                  ${marketPrice.volume24h.toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
