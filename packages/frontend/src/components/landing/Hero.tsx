import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Wallet as WalletIcon } from 'lucide-react';
import { useState } from 'react';
import Deposit from '../../pages/Deposit';
import Withdrawal from '../../pages/Withdrawal';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdrawal'>('withdrawal');

  return (
    <section className="relative pt-20 sm:pt-28 md:pt-32 pb-16 sm:pb-20 px-4 w-full overflow-x-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-slate-900 to-slate-900 pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* ── Left column ── */}
          <div className="space-y-6 sm:space-y-8 min-w-0">
            <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
              <Smartphone className="text-primary shrink-0" size={16} />
              <span className="text-sm text-primary font-medium">
                Service d'échange instantané
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Échangez Mobile Money{' '}
              <span className="text-primary">↔ Crypto</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300">
              Envoyez du Mobile Money, recevez des crypto sur votre wallet Binance/Trust Wallet.
              Ou l'inverse : envoyez crypto, recevez Mobile Money. Simple et rapide.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-4 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition shadow-lg shadow-primary/20"
              >
                <span>Commencer un échange</span>
                <ArrowRight size={20} />
              </Link>

              <a href="#exchange-preview"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:py-4 border border-slate-700 hover:border-primary text-white rounded-lg font-semibold transition"
              >
                Calculer le taux
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 sm:p-4 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Smartphone className="text-green-500 shrink-0" size={16} />
                  <span className="text-xs sm:text-sm text-slate-400 truncate">Mobile Money accepté</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 bg-red-500/20 rounded flex items-center justify-center shrink-0">
                    <span className="text-xs text-red-500 font-bold">M</span>
                  </div>
                  <div className="w-6 h-6 bg-orange-500/20 rounded flex items-center justify-center shrink-0">
                    <span className="text-xs text-orange-500 font-bold">O</span>
                  </div>
                  <div className="w-6 h-6 bg-red-600/20 rounded flex items-center justify-center shrink-0">
                    <span className="text-xs text-red-600 font-bold">A</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 sm:p-4 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <WalletIcon className="text-primary shrink-0" size={16} />
                  <span className="text-xs sm:text-sm text-slate-400 truncate">Wallets supportés</span>
                </div>
                <p className="text-xs text-slate-300 truncate">Binance, Trust Wallet, RedotPay…</p>
              </div>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="relative mt-4 lg:mt-0 min-w-0 w-full">
            {/* Glows uniquement sur sm+ et strictement contenus */}
            <div className="hidden sm:block absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl pointer-events-none" style={{ zIndex: 0 }} />
            <div className="hidden sm:block absolute -bottom-8 -left-8 w-32 h-32 bg-green-500/20 rounded-full blur-3xl pointer-events-none" style={{ zIndex: 0 }} />

            <div
              className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 p-4 sm:p-6 lg:p-8 shadow-2xl scroll-container scrollbar-thin scrollbar-hover w-full"
              style={{ zIndex: 1 }}
            >
              <div className="w-full min-w-0">
                {/* Tab switcher */}
                <div className="flex bg-slate-800 border border-slate-700 rounded-xl p-1 mb-6 sm:mb-8">
                  <button
                    onClick={() => setActiveTab('withdrawal')}
                    className={`flex-1 py-2.5 sm:py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'withdrawal'
                        ? 'bg-green-500 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                      }`}
                  >
                    Retrait
                  </button>
                  <button
                    onClick={() => setActiveTab('deposit')}
                    className={`flex-1 py-2.5 sm:py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'deposit'
                        ? 'bg-green-500 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                      }`}
                  >
                    Dépôt
                  </button>
                </div>

                {/* Tab content */}
                {activeTab === 'deposit' ? <Deposit /> : <Withdrawal />}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}