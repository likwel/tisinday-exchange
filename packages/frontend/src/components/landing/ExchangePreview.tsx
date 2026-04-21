import { useState, useEffect } from 'react';
import {
  ArrowDownUp,
  TrendingUp,
  Smartphone,
  Clock,
  Phone,
  Zap,
  DollarSign,
  Lock,
  UserPlus,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
} from 'lucide-react';

const cryptos = [
  { symbol: 'USDT', name: 'Tether', rate: 5000 },
  { symbol: 'BTC', name: 'Bitcoin', rate: 216250000 },
  { symbol: 'ETH', name: 'Ethereum', rate: 11400000 },
  { symbol: 'BNB', name: 'Binance Coin', rate: 1575000 },
];

const providers = [
  {
    id: 'MVOLA',
    name: 'MVola',
    icon: <Smartphone size={20} />,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/30',
    activeBorder: 'border-emerald-500',
  },
  {
    id: 'ORANGE_MONEY',
    name: 'Orange Money',
    icon: <Smartphone size={20} />,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10 border-orange-500/30',
    activeBorder: 'border-orange-500',
  },
  {
    id: 'AIRTEL_MONEY',
    name: 'Airtel Money',
    icon: <Smartphone size={20} />,
    color: 'text-red-400',
    bg: 'bg-red-500/10 border-red-500/30',
    activeBorder: 'border-red-500',
  },
];

export default function ExchangePreview() {
  const [direction, setDirection] = useState<'deposit' | 'withdrawal'>('deposit');
  const [mgaAmount, setMgaAmount] = useState('50000');
  const [cryptoAmount, setCryptoAmount] = useState('');
  const [selectedCrypto, setSelectedCrypto] = useState('USDT');
  const [selectedProvider, setSelectedProvider] = useState('MVOLA');

  const currentRate = cryptos.find(c => c.symbol === selectedCrypto)?.rate ?? 1;

  useEffect(() => {
    if (direction === 'deposit') {
      const val = parseFloat(mgaAmount || '0') / currentRate;
      setCryptoAmount(val > 0 ? val.toFixed(8) : '');
    } else {
      const val = parseFloat(cryptoAmount || '0') * currentRate;
      setMgaAmount(val > 0 ? Math.round(val).toString() : '');
    }
  }, [mgaAmount, cryptoAmount, selectedCrypto, direction]);

  const swapDirection = () => {
    setDirection(d => (d === 'deposit' ? 'withdrawal' : 'deposit'));
    const temp = mgaAmount;
    setMgaAmount(cryptoAmount);
    setCryptoAmount(temp);
  };

  const isDeposit = direction === 'deposit';

  return (
    <section id="exchange-preview" className="py-20 px-4 bg-slate-800/50">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Calculez votre conversion
          </h2>
          <p className="text-xl text-slate-300">
            Taux en temps réel — sans frais cachés
          </p>
        </div>

        {/* Main card */}
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl">

          {/* Direction toggle */}
          <div className="flex rounded-xl bg-slate-800 p-1 mb-6 gap-1">
            <button
              onClick={() => setDirection('deposit')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                isDeposit
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ArrowDown size={15} />
              Dépôt (MGA → Crypto)
            </button>
            <button
              onClick={() => setDirection('withdrawal')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                !isDeposit
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ArrowUp size={15} />
              Retrait (Crypto → MGA)
            </button>
          </div>

          {/* Provider selection */}
          <div className="mb-6">
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
              Opérateur Mobile Money
            </label>
            <div className="grid grid-cols-3 gap-3">
              {providers.map(provider => {
                const isActive = selectedProvider === provider.id;
                return (
                  <button
                    key={provider.id}
                    onClick={() => setSelectedProvider(provider.id)}
                    className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                      isActive
                        ? `${provider.activeBorder} bg-slate-800`
                        : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                    }`}
                  >
                    {isActive && (
                      <CheckCircle2
                        size={14}
                        className="absolute top-2 right-2 text-emerald-400"
                      />
                    )}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 border ${provider.bg} ${provider.color}`}
                    >
                      {provider.icon}
                    </div>
                    <div className="text-xs text-white font-medium text-center leading-tight">
                      {provider.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* From field */}
          <div className="mb-1">
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              {isDeposit ? 'Vous envoyez (MGA)' : 'Vous envoyez (Crypto)'}
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                value={isDeposit ? mgaAmount : cryptoAmount}
                onChange={e =>
                  isDeposit
                    ? setMgaAmount(e.target.value)
                    : setCryptoAmount(e.target.value)
                }
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white text-xl font-semibold focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="0"
              />
              {isDeposit ? (
                <div className="bg-slate-800 border border-slate-700 rounded-xl px-5 flex items-center text-white font-semibold text-sm">
                  MGA
                </div>
              ) : (
                <select
                  value={selectedCrypto}
                  onChange={e => setSelectedCrypto(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white font-semibold text-sm focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  {cryptos.map(c => (
                    <option key={c.symbol} value={c.symbol}>
                      {c.symbol}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Swap button */}
          <div className="flex justify-center my-3 relative z-10">
            <button
              onClick={swapDirection}
              className="w-11 h-11 bg-emerald-500 hover:bg-emerald-600 active:scale-95 rounded-full flex items-center justify-center transition-all duration-150 shadow-lg shadow-emerald-500/30"
            >
              <ArrowDownUp size={18} className="text-white" />
            </button>
          </div>

          {/* To field */}
          <div className="mb-6">
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              {isDeposit ? 'Vous recevez (Crypto)' : 'Vous recevez (MGA)'}
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={isDeposit ? cryptoAmount : mgaAmount}
                readOnly
                className="flex-1 bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-4 text-emerald-400 text-xl font-bold cursor-default"
                placeholder="0.00000000"
              />
              {isDeposit ? (
                <select
                  value={selectedCrypto}
                  onChange={e => setSelectedCrypto(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white font-semibold text-sm focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  {cryptos.map(c => (
                    <option key={c.symbol} value={c.symbol}>
                      {c.symbol}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="bg-slate-800 border border-slate-700 rounded-xl px-5 flex items-center text-white font-semibold text-sm">
                  MGA
                </div>
              )}
            </div>
          </div>

          {/* Rate info */}
          <div className="bg-slate-800 rounded-xl p-4 space-y-3 mb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Taux de change</span>
              <span className="text-white font-medium flex items-center gap-1.5">
                <TrendingUp size={14} className="text-emerald-400" />
                1 {selectedCrypto} = {currentRate.toLocaleString('fr-FR')} MGA
              </span>
            </div>
            <div className="h-px bg-slate-700" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Frais de transaction</span>
              <span className="text-emerald-400 font-semibold">0 % — gratuit</span>
            </div>
            <div className="h-px bg-slate-700" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Délai de traitement</span>
              <span className="text-white font-medium flex items-center gap-1.5">
                <Clock size={14} className="text-slate-400" />
                5 – 15 minutes
              </span>
            </div>
          </div>

          {/* CTA */}
          <a
            href="/register"
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] text-white rounded-xl font-semibold transition-all duration-150 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
          >
            <UserPlus size={18} />
            Créer un compte pour continuer
          </a>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col items-center gap-2 text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Zap size={18} className="text-emerald-400" />
            </div>
            <span className="text-xs text-slate-400">Traitement</span>
            <span className="text-white font-bold text-sm">5 – 15 min</span>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col items-center gap-2 text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <DollarSign size={18} className="text-emerald-400" />
            </div>
            <span className="text-xs text-slate-400">Minimum</span>
            <span className="text-white font-bold text-sm">1 000 MGA</span>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col items-center gap-2 text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Lock size={18} className="text-emerald-400" />
            </div>
            <span className="text-xs text-slate-400">Sécurité</span>
            <span className="text-white font-bold text-sm">2FA activé</span>
          </div>
        </div>

      </div>
    </section>
  );
}