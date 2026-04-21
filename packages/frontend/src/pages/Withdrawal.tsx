import { useState, useEffect } from 'react';
import { RefreshCw, Check, Send, Copy, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';

const CRYPTO_OPTIONS = [
  { id: 'USDT', name: 'USDT', icon: '₮', color: '#26a17b' },
  { id: 'BTC',  name: 'BTC',  icon: '₿', color: '#f7931a' },
  { id: 'ETH',  name: 'ETH',  icon: 'Ξ', color: '#627eea' },
];

const PROVIDERS = [
  { id: 'ORANGE_MONEY', name: 'Orange Money', color: '#ff6600' },
  { id: 'MVOLA',        name: 'Mvola',        color: '#e2001a' },
  { id: 'AIRTEL_MONEY', name: 'Airtel Money', color: '#cc0000' },
];

const MIN_CRYPTO: Record<string, number> = {
  USDT: 5,
  BTC: 0.0001,
  ETH: 0.005,
};

const TISINDAY_ADDRESSES: Record<string, string> = {
  USDT: '0xTisinday742d35Cc6634C0532925a3b844Bc9e7595f0',
  BTC:  'bc1qTisindayAddress123456789',
  ETH:  '0xTisindayEth742d35Cc6634C0532925a3b844Bc9e',
};

interface WithdrawalProps {
  maxWidth?: string;
}

export default function Withdrawal({ maxWidth = 'max-w-2xl' }: WithdrawalProps) {
  const [step, setStep]               = useState(1);
  const [crypto, setCrypto]           = useState('USDT');
  const [cryptoAmount, setCryptoAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [provider, setProvider]       = useState('ORANGE_MONEY');
  const [remember, setRemember]       = useState(false);
  const [agreed, setAgreed]           = useState(false);
  const [loading, setLoading]         = useState(false);
  const [rates, setRates]             = useState<any[]>([]);
  const [rateLabel, setRateLabel]     = useState('Orange');
  const [transactionId, setTransactionId] = useState('');
  const [txHash, setTxHash]           = useState('');

  useEffect(() => { loadRates(); }, []);

  const loadRates = async () => {
    try {
      const res = await api.get('/mobile-money/rates');
      setRates(res.data.data);
    } catch {
      // silent
    }
  };

  const getRate = () => {
    const r = rates.find((r: any) => r.cryptoCurrency === crypto);
    return r?.rateInMGA ?? 4160;
  };

  const getMGAAmount = () => {
    if (!cryptoAmount) return '';
    const parsed = parseFloat(cryptoAmount);
    if (isNaN(parsed)) return '';
    return (parsed * getRate()).toLocaleString('fr-MG');
  };

  const getRateDisplay = () => {
    return `${getRate().toLocaleString('fr-MG')} Ar`;
  };

  const minCrypto = MIN_CRYPTO[crypto] ?? 5;
  const isAmountValid = parseFloat(cryptoAmount) >= minCrypto;
  const selectedCrypto = CRYPTO_OPTIONS.find(c => c.id === crypto)!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { toast.error('Veuillez accepter les conditions'); return; }
    if (!isAmountValid) { toast.error(`Minimum ${minCrypto} ${crypto}`); return; }
    setLoading(true);
    try {
      const res = await api.post('/mobile-money/withdrawal', {
        provider,
        cryptoAmount: parseFloat(cryptoAmount),
        phoneNumber,
        accountName,
        cryptoCurrency: crypto,
      });
      setTransactionId(res.data.data.id);
      toast.success('Demande créée ! Envoyez vos crypto à l\'adresse indiquée');
      setStep(2);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur lors de la création');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitTxHash = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/mobile-money/${transactionId}/proof`, { txHash });
      toast.success('Transaction enregistrée ! Vérification en cours...');
      setStep(3);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  // ─── STEP 1 ────────────────────────────────────────────────────────────────
  if (step === 1) return (
    <div className={`${maxWidth} mx-auto space-y-4`}>

      
      <h1 className="text-3xl font-bold text-white">Retrait</h1>

      {/* Rate banner */}
      <div className="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-xl px-5 py-4">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-green-400 italic">{getRateDisplay()}</span>
          <span className="flex items-center gap-1 text-slate-400 text-sm">
            {PROVIDERS.find(p => p.id === provider)?.name.split(' ')[0]}
            <span className="w-4 h-4 rounded-full bg-slate-600 flex items-center justify-center text-xs cursor-help" title="Taux de change actuel">?</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadRates}
            className="flex items-center gap-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs px-3 py-1.5 rounded-lg transition"
          >
            <RefreshCw size={12} />
            AUTO
          </button>
          <span className="text-slate-400 text-sm font-mono">24/24</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-5">

        {/* J'envoie (crypto) */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-white">
              J'envoie <span className="text-red-400">*</span>{' '}
              <span className="text-slate-400 font-normal">(À bien vérifier)</span>
            </label>
            <span className="text-xs text-slate-400">Montant en {crypto}</span>
          </div>
          <div className="flex rounded-xl overflow-hidden border border-slate-600 focus-within:border-green-500 transition">
            <input
              type="number"
              value={cryptoAmount}
              onChange={e => setCryptoAmount(e.target.value)}
              placeholder={String(minCrypto)}
              min={minCrypto}
              step="any"
              required
              className="flex-1 bg-slate-700 px-4 py-3.5 text-white text-lg outline-none"
            />
            <button
              type="button"
              onClick={() => setCryptoAmount(String(minCrypto))}
              className="bg-slate-600 hover:bg-slate-500 text-white text-xs font-bold px-4 transition"
            >
              Min
            </button>
            {/* Crypto selector */}
            <div className="relative">
              <select
                value={crypto}
                onChange={e => setCrypto(e.target.value)}
                className="appearance-none bg-slate-600 hover:bg-slate-500 text-white h-full pl-3 pr-10 cursor-pointer outline-none transition"
              >
                {CRYPTO_OPTIONS.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <div
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-sm pointer-events-none"
                style={{ backgroundColor: selectedCrypto.color }}
              >
                {selectedCrypto.icon}
              </div>
            </div>
          </div>
          {cryptoAmount && (
            <p className={`text-xs mt-1.5 flex items-center gap-1 ${isAmountValid ? 'text-green-400' : 'text-red-400'}`}>
              {isAmountValid
                ? <><Check size={12} /> Minimum : {minCrypto.toFixed(2)} {crypto} ✓</>
                : <>⚠ Minimum : {minCrypto.toFixed(2)} {crypto}</>}
            </p>
          )}
        </div>

        {/* Je reçois (MGA) */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-white">Je reçois</label>
            <span className="text-xs text-slate-400">Montant en Ariary</span>
          </div>
          <div className="flex rounded-xl overflow-hidden border border-slate-600">
            <input
              type="text"
              value={getMGAAmount()}
              readOnly
              placeholder="0"
              className="flex-1 bg-slate-700 px-4 py-3.5 text-white text-lg outline-none cursor-default"
            />
            {/* Madagascar flag */}
            <div className="bg-slate-600 flex items-center justify-center px-4">
              <span className="text-xl">🇲🇬</span>
            </div>
          </div>
        </div>

        {/* Numéro + Titulaire */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Mon numéro de téléphone <span className="text-red-400">*</span>
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
              required
              placeholder="Exemple : 032 12 345 67"
              className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Titulaire du compte <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={accountName}
              onChange={e => setAccountName(e.target.value)}
              required
              placeholder="Exemple : Rakoto"
              className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition"
            />
          </div>
        </div>

        {/* Méthode de paiement */}
        <div>
          <label className="text-sm font-medium text-white block mb-3">Méthode de paiement</label>
          <div className="flex gap-6">
            {PROVIDERS.map(p => (
              <label key={p.id} className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => setProvider(p.id)}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition cursor-pointer ${
                    provider === p.id ? 'border-green-400' : 'border-slate-500'
                  }`}
                >
                  {provider === p.id && <div className="w-3 h-3 rounded-full bg-green-400" />}
                </div>
                <span className="text-sm text-white">{p.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Se souvenir */}
        <label className="flex items-center gap-3 cursor-pointer">
          <div
            onClick={() => setRemember(!remember)}
            className={`w-5 h-5 border-2 rounded flex items-center justify-center transition ${
              remember ? 'bg-green-500 border-green-500' : 'border-slate-500'
            }`}
          >
            {remember && <Check size={12} className="text-white" />}
          </div>
          <span className="text-sm text-slate-300">Se souvenir de mes informations</span>
        </label>

        {/* CGU */}
        <label className="flex items-start gap-3 cursor-pointer">
          <div
            onClick={() => setAgreed(!agreed)}
            className={`mt-0.5 w-5 h-5 border-2 rounded flex-shrink-0 flex items-center justify-center transition ${
              agreed ? 'bg-green-500 border-green-500' : 'border-slate-500'
            }`}
          >
            {agreed && <Check size={12} className="text-white" />}
          </div>
          <span className="text-sm text-slate-300 leading-relaxed">
            En cochant cette case, je certifie avoir lu et pris connaissance{' '}
            <a href="/legal/terms" className="text-green-400 hover:underline">
              des conditions générales d'utilisation
            </a>{' '}
            du site internet et les accepter sans réserve.
          </span>
        </label>

        {/* Submit row */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="submit"
            disabled={loading || !agreed || !isAmountValid}
            className="px-8 py-3.5 bg-green-500 hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-xl transition text-base"
          >
            {loading ? 'Création...' : 'Soumettre'}
          </button>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={18} className="text-yellow-400" />
            let's encrypt
          </div>
        </div>
      </form>
    </div>
  );

  // ─── STEP 2 ────────────────────────────────────────────────────────────────
  if (step === 2) return (
    <div className={`${maxWidth} mx-auto space-y-4`}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="text-green-400" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Envoyez vos crypto</h2>
          <p className="text-slate-400">
            Montant exact :{' '}
            <span className="text-white font-semibold">{cryptoAmount} {crypto}</span>
          </p>
        </div>

        {/* Tisinday address */}
        <div className="bg-slate-700/50 rounded-xl p-5 space-y-3">
          <p className="text-xs text-slate-400">Adresse Tisinday ({crypto})</p>
          <div className="flex items-center justify-between bg-slate-800 rounded-lg px-4 py-3">
            <p className="text-white font-mono text-sm break-all">
              {TISINDAY_ADDRESSES[crypto] || 'Adresse non disponible'}
            </p>
            <button
              onClick={() => {
                navigator.clipboard.writeText(TISINDAY_ADDRESSES[crypto] || '');
                toast.success('Adresse copiée !');
              }}
              className="ml-3 p-2 hover:bg-slate-700 rounded-lg flex-shrink-0 transition"
            >
              <Copy size={18} className="text-slate-400" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmitTxHash} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Hash de transaction (TxHash)
            </label>
            <input
              type="text"
              value={txHash}
              onChange={e => setTxHash(e.target.value)}
              required
              placeholder="0x1234567890abcdef..."
              className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3.5 text-white font-mono text-sm focus:outline-none focus:border-green-500 transition"
            />
            <p className="text-xs text-slate-400 mt-1">
              Vous le trouverez dans votre wallet après l'envoi
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-green-500 hover:bg-green-400 disabled:opacity-50 text-white font-bold rounded-xl transition"
          >
            {loading ? 'Vérification...' : "J'ai envoyé les crypto"}
          </button>
        </form>
      </div>
    </div>
  );

  // ─── STEP 3 ────────────────────────────────────────────────────────────────
  return (
    <div className={`${maxWidth} mx-auto space-y-4`}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
          <Check className="text-green-400" size={40} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Vérification en cours</h2>
          <p className="text-slate-400">
            Nous vérifions votre transaction sur la blockchain.
          </p>
        </div>
        <div className="bg-slate-700/50 rounded-xl p-4 space-y-2 text-sm text-left">
          <div className="flex justify-between">
            <span className="text-slate-400">Vous recevrez</span>
            <span className="text-green-400 font-semibold">{getMGAAmount()} Ariary</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Numéro</span>
            <span className="text-white">{phoneNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Titulaire</span>
            <span className="text-white">{accountName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">TxHash</span>
            <span className="text-white font-mono text-xs">{txHash.substring(0, 20)}...</span>
          </div>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
          <p className="text-sm text-blue-400">
            Vous recevrez le paiement Mobile Money dans 5–30 minutes après confirmation blockchain.
          </p>
        </div>
      </div>
    </div>
  );
}