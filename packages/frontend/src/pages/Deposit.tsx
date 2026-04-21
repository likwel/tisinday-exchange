import { useState, useEffect } from 'react';
import {
  RefreshCw, AlertTriangle, Check, Clock, Copy, ShieldCheck, Smartphone, Sparkles,      // NOUVEAU
  Gift,          // NOUVEAU
  Star,          // NOUVEAU
  Rocket,        // NOUVEAU
  Award,         // NOUVEAU
  Users,         // NOUVEAU
  TrendingUp,    // NOUVEAU
  CheckCircle2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import Confetti from "react-confetti";

const CRYPTO_OPTIONS = [
  { id: 'USDT', name: 'USDT', icon: '₮', color: '#26a17b' },
  { id: 'BTC', name: 'BTC', icon: '₿', color: '#f7931a' },
  { id: 'ETH', name: 'ETH', icon: 'Ξ', color: '#627eea' },
];

const PROVIDERS = [
  { id: 'ORANGE_MONEY', name: 'Orange Money', color: '#ff6600' },
  { id: 'MVOLA', name: 'Mvola', color: '#e2001a' },
  { id: 'AIRTEL_MONEY', name: 'Airtel Money', color: '#cc0000' },
];

const MIN_AMOUNT = 25000;

interface DepositProps {
  maxWidth?: string;
}

export default function Deposit({ maxWidth = 'max-w-2xl' }: DepositProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [crypto, setCrypto] = useState('USDT');
  const [recipientId, setRecipientId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(''); // AJOUTER CETTE LIGNE
  const [provider, setProvider] = useState('ORANGE_MONEY');
  const [remember, setRemember] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rates, setRates] = useState<any[]>([]);
  const [reserve, setReserve] = useState<number>(347.86);
  const [transactionId, setTransactionId] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [account, setAccount] = useState<any>(null);

   const [show, setShow] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ratesRes, accountsRes] = await Promise.all([
        api.get('/mobile-money/rates'),
        api.get('/mobile-money/accounts'),
      ]);
      setRates(ratesRes.data.data);
      const accs = accountsRes.data.data;
      setAccount(accs);
    } catch {
      // silently fail
    }
  };

  const getRate = () => {
    const r = rates.find((r: any) => r.cryptoCurrency === crypto);
    return r?.rateInMGA ?? 4566;
  };

  const getCryptoAmount = () => {
    if (!amount) return '';
    const parsed = parseFloat(amount);
    if (isNaN(parsed)) return '';
    return (parsed / getRate()).toFixed(2);
  };

  const isAmountValid = parseFloat(amount) >= MIN_AMOUNT;
  const selectedCrypto = CRYPTO_OPTIONS.find(c => c.id === crypto)!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { toast.error('Veuillez accepter les conditions'); return; }
    if (!isAmountValid) { toast.error(`Minimum ${MIN_AMOUNT.toLocaleString()} Ariary`); return; }
    if (!phoneNumber) { toast.error('Numéro de téléphone requis'); return; } // VALIDATION

    setLoading(true);
    try {
      const res = await api.post('/mobile-money/deposit', {
        provider,
        amount: parseFloat(amount),
        cryptoCurrency: crypto,
        phoneNumber,          // INCLUS ICI
        recipientId,
        walletType: 'Email',  // Valeur par défaut si c'est un email
      });
      setTransactionId(res.data.data.id);
      toast.success('Demande créée ! Effectuez le paiement');
      setStep(2);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur lors de la création');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/mobile-money/${transactionId}/proof`, { referenceNumber });
      setShow(true);
      toast.success('Preuve envoyée !');
      setStep(3);
      // ⏱️ disparaît après 3 secondes
      setTimeout(() => {
        setShow(false);
      }, 3000);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const providerAccount = Array.isArray(account)
    ? account.find((a: any) => a.provider === provider)
    : null;

  // ─── STEP 1 ────────────────────────────────────────────────────────────────
  if (step === 1) return (
    <div className={`${maxWidth} mx-auto space-y-4`}>

      <h1 className="text-3xl font-bold text-white">Dépôt</h1>

      {/* Reserve banner */}
      <div className="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-xl px-5 py-4">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-green-400 italic">{reserve.toFixed(2)} {crypto}</span>
          <span className="text-slate-400 text-sm">de réserve.</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs px-3 py-1.5 rounded-lg transition"
          >
            <RefreshCw size={12} />
            AUTO
          </button>
          <span className="text-slate-400 text-sm font-mono">24/24</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-5">

        {/* J'envoie */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-white">
              J'envoie <span className="text-red-400">*</span>
            </label>
            <span className="text-xs text-slate-400">Montant en Ariary</span>
          </div>
          <div className="flex rounded-xl overflow-hidden border border-slate-600 focus-within:border-green-500 transition">
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="25000"
              min={MIN_AMOUNT}
              required
              className="flex-1 bg-slate-700 px-4 py-3.5 text-white text-lg outline-none"
            />
            <button
              type="button"
              onClick={() => setAmount(String(MIN_AMOUNT))}
              className="bg-slate-600 hover:bg-slate-500 text-white text-xs font-bold px-4 transition"
            >
              Min
            </button>
            <div className="bg-slate-600 flex items-center justify-center px-3">
              <span className="text-xl">🇲🇬</span>
            </div>
          </div>
          {amount && (
            <p className={`text-xs mt-1.5 flex items-center gap-1 ${isAmountValid ? 'text-green-400' : 'text-red-400'}`}>
              {isAmountValid
                ? <><Check size={12} /> Minimum: {MIN_AMOUNT.toLocaleString('fr-MG')} Ariary ✓</>
                : <>⚠ Minimum: {MIN_AMOUNT.toLocaleString('fr-MG')} Ariary</>}
            </p>
          )}
        </div>

        {/* Je reçois */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-white">
              Je reçois <span className="text-red-400">*</span>
            </label>
            <span className="text-xs text-slate-400">Montant en {crypto}</span>
          </div>
          <div className="flex rounded-xl overflow-hidden border border-green-500/50 focus-within:border-green-400 transition">
            <input
              type="text"
              value={getCryptoAmount()}
              readOnly
              placeholder="0.00"
              className="flex-1 bg-slate-700 px-4 py-3.5 text-white text-lg outline-none cursor-default"
            />
            <div className="relative">
              <select
                value={crypto}
                onChange={e => setCrypto(e.target.value)}
                className="appearance-none bg-slate-600 hover:bg-slate-500 text-white h-full px-4 pr-8 cursor-pointer outline-none transition"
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
        </div>

        {/* Adresse / ID destinataire */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-white">
              Adresse Email ou ID {crypto} <span className="text-red-400">*</span>
            </label>
            <span className="text-xs text-orange-400 flex items-center gap-1">
              <AlertTriangle size={12} /> à lire !!
            </span>
          </div>
          <input
            type="text"
            value={recipientId}
            onChange={e => setRecipientId(e.target.value)}
            required
            placeholder={crypto === 'USDT' ? 'Exemple : chloe@gmail.com' : `Adresse ${crypto}`}
            className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition"
          />
        </div>

        {/* AJOUTER CE CHAMP - Numéro de téléphone */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-white">
              Votre numéro Mobile Money <span className="text-red-400">*</span>
            </label>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Smartphone size={12} /> Pour le paiement
            </span>
          </div>
          <input
            type="tel"
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            required
            placeholder="034 00 000 00"
            className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition"
          />
          <p className="text-xs text-slate-400 mt-1.5">
            Le numéro depuis lequel vous allez payer
          </p>
        </div>

        {/* Méthode de paiement */}
        <div>
          <label className="text-sm font-medium text-white block mb-3">Méthode de paiement</label>
          <div className="flex gap-6">
            {PROVIDERS.map(p => (
              <label key={p.id} className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => setProvider(p.id)}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition cursor-pointer ${provider === p.id ? 'border-green-400' : 'border-slate-500'
                    }`}
                >
                  {provider === p.id && (
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  )}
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
            className={`w-5 h-5 border-2 rounded flex items-center justify-center transition ${remember ? 'bg-green-500 border-green-500' : 'border-slate-500'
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
            className={`mt-0.5 w-5 h-5 border-2 rounded flex-shrink-0 flex items-center justify-center transition ${agreed ? 'bg-green-500 border-green-500' : 'border-slate-500'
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
          <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="text-orange-400" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Effectuez le paiement</h2>
          <p className="text-slate-400">
            Envoyez <span className="text-white font-semibold">{parseFloat(amount).toLocaleString('fr-MG')} Ariary</span> via {PROVIDERS.find(p => p.id === provider)?.name}
          </p>
        </div>

        {providerAccount && (
          <div className="bg-slate-700/50 rounded-xl p-5 text-center space-y-1">
            <p className="text-xs text-slate-400">{providerAccount.provider}</p>
            <div className="flex items-center justify-center gap-2">
              <p className="text-3xl font-bold text-white">{providerAccount.phoneNumber}</p>
              <button
                onClick={() => { navigator.clipboard.writeText(providerAccount.phoneNumber); toast.success('Copié !'); }}
                className="p-2 hover:bg-slate-600 rounded-lg transition"
              >
                <Copy size={18} className="text-slate-400" />
              </button>
            </div>
            <p className="text-sm text-slate-400">Au nom de : {providerAccount.accountName}</p>
          </div>
        )}

        <form onSubmit={handleSubmitProof} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Numéro de référence Mobile Money
            </label>
            <input
              type="text"
              value={referenceNumber}
              onChange={e => setReferenceNumber(e.target.value)}
              required
              placeholder="Ex: MM20240101XXXX"
              className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-green-500 transition"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-green-500 hover:bg-green-400 disabled:opacity-50 text-white font-bold rounded-xl transition"
          >
            {loading ? 'Envoi...' : "J'ai effectué le paiement"}
          </button>
        </form>
      </div>
    </div>
  );

  // ─── STEP 3 ────────────────────────────────────────────────────────────────
  return (
    <div className={`${maxWidth} mx-auto space-y-4`}>
      {show && <Confetti />}
      {/* Animated Success Card */}
      <div className="bg-gradient-to-br from-green-500/10 via-slate-800 to-emerald-500/10 border-2 border-green-500/30 rounded-2xl p-8 relative overflow-hidden animate-fadeIn">

        {/* Confetti Background Effect */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-float"></div>
          <div className="absolute top-10 right-1/4 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-float-delay-1"></div>
          <div className="absolute top-5 left-3/4 w-2 h-2 bg-blue-400 rounded-full animate-float-delay-2"></div>
          <div className="absolute top-20 left-1/2 w-1 h-1 bg-pink-400 rounded-full animate-float"></div>
          <div className="absolute top-16 right-1/3 w-2 h-2 bg-purple-400 rounded-full animate-float-delay-1"></div>
        </div>

        {/* Success Icon with Animation */}

        {/* Success Message */}
        <div className="text-center space-y-4 mb-6">
          {/* Check Icon moderne avec animation */}
          <div className="flex justify-center animate-slideDown">
            <div className="relative">
              {/* Cercle de fond avec animation */}
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-16 h-16 bg-green-500/30 rounded-full flex items-center justify-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-7 h-7 text-white animate-checkmark"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Titre */}
          <div className="animate-slideDown animation-delay-100">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Paiement Confirmé
            </h2>
            <p className="text-green-400 font-medium">
              Transaction en cours de traitement
            </p>
          </div>

          {/* Détails de la transaction */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 animate-slideDown animation-delay-200">
            <div className="flex items-center justify-center gap-2 text-slate-300">
              <span className="text-2xl font-bold text-green-400">
                {getCryptoAmount()} {crypto}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 mt-2 text-sm text-slate-400">
              <Clock className="w-4 h-4" />
              <span>Délai de traitement : 5-15 minutes</span>
            </div>
          </div>
        </div>

        {/* Ajouter ces styles dans votre fichier CSS ou dans index.css */}
        <style>{`
  @keyframes checkmark {
    0% {
      transform: scale(0) rotate(45deg);
      opacity: 0;
    }
    50% {
      transform: scale(1.2) rotate(45deg);
    }
    100% {
      transform: scale(1) rotate(0deg);
      opacity: 1;
    }
  }

  .animate-checkmark {
    animation: checkmark 0.6s ease-in-out;
  }

  .animation-delay-100 {
    animation-delay: 0.1s;
  }

  .animation-delay-200 {
    animation-delay: 0.2s;
  }
`}</style>

        {/* Transaction Details */}
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 space-y-3 mb-6 animate-slideUp">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Montant envoyé</span>
            <span className="text-white font-semibold">{parseFloat(amount).toLocaleString('fr-MG')} Ar</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Vous recevez</span>
            <span className="text-green-400 font-bold text-lg">{getCryptoAmount()} {crypto}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Destinataire</span>
            <span className="text-white font-mono text-xs truncate max-w-[200px]">{recipientId}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-700">
            <span className="text-slate-400 text-sm">Méthode</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">{PROVIDERS.find(p => p.id === provider)?.name}</span>
            </div>
          </div>
        </div>

        {/* Reward Banner */}
        <div className="bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-red-500/20 border-2 border-yellow-500/40 rounded-xl p-4 mb-6 animate-slideUp animation-delay-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <Gift className="text-yellow-400" size={24} />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Gagnez 5 000 Ar</p>
                <p className="text-yellow-400 text-xs">Pour chaque ami parrainé</p>
              </div>
            </div>
            <button
              onClick={() => {
                const shareText = `Je viens d'échanger facilement mes Ariary contre du ${crypto} sur Tisinday ! Rejoins-moi et gagne 5000 Ar : ${window.location.origin}`;
                if (navigator.share) {
                  navigator.share({ text: shareText });
                } else {
                  navigator.clipboard.writeText(shareText);
                  toast.success('Lien copié ! Partage-le avec tes amis');
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-slate-900 font-bold text-sm rounded-lg transition-all hover:scale-105"
            >
              <Users size={16} />
              Partager
            </button>
          </div>
        </div>

        {/* Social Share Buttons */}
        <div className="space-y-3 animate-slideUp animation-delay-200">
          <div className="flex items-center justify-center gap-2 text-slate-400 text-sm font-semibold">
            <Star className="text-yellow-400" size={18} />
            <span>Partagez votre succès et aidez vos amis !</span>
            <Star className="text-yellow-400" size={18} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                const text = `J'ai échangé ${amount} Ar → ${getCryptoAmount()} ${crypto} sur Tisinday en quelques clics ! Super rapide`;
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}&quote=${encodeURIComponent(text)}`, '_blank');
              }}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-[#1877f2] hover:bg-[#166fe5] text-white font-semibold rounded-xl transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
            <button
              onClick={() => {
                const text = `Échange ${crypto} facile sur Tisinday ! Je recommande`;
                window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + window.location.origin)}`, '_blank');
              }}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-[#25d366] hover:bg-[#20bd5a] text-white font-semibold rounded-xl transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6 animate-slideUp animation-delay-300">
          <button
            onClick={() => {
              setStep(1);
              setAmount('');
              setRecipientId('');
              setPhoneNumber('');
              setReferenceNumber('');
              setAgreed(false);
            }}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-all hover:scale-105"
          >
            <RefreshCw size={18} />
            Nouvel échange
          </button>
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold rounded-xl transition-all hover:scale-105 shadow-lg shadow-green-500/30"
          >
            Tableau de bord
            <Rocket size={18} />
          </button>
        </div>

        {/* Trust Badges */}
        <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-slate-700 animate-fadeIn animation-delay-400">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <ShieldCheck size={16} className="text-green-400" />
            <span>Sécurisé SSL</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Check size={16} className="text-green-400" />
            <span>2FA Activé</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Clock size={16} className="text-green-400" />
            <span>Support 24/7</span>
          </div>
        </div>
      </div>

      {/* Quick Stats Banner */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl p-4 animate-slideUp animation-delay-500">
        <div className="flex items-center justify-around text-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 mb-1">
              <TrendingUp className="text-blue-400" size={20} />
              <p className="text-2xl font-bold text-white">500+</p>
            </div>
            <p className="text-xs text-slate-400">Échanges/jour</p>
          </div>
          <div className="w-px h-10 bg-slate-700"></div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 mb-1">
              <Award className="text-yellow-400" size={20} />
              <p className="text-2xl font-bold text-white">4.9</p>
            </div>
            <p className="text-xs text-slate-400">Note moyenne</p>
          </div>
          <div className="w-px h-10 bg-slate-700"></div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 mb-1">
              <Clock className="text-green-400" size={20} />
              <p className="text-2xl font-bold text-white">5-15min</p>
            </div>
            <p className="text-xs text-slate-400">Traitement</p>
          </div>
        </div>
      </div>
    </div>
  );
}