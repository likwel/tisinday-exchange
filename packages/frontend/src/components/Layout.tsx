import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, TrendingUp, Wallet, Settings, LogOut, ArrowDownLeft, ArrowUpRight, Shield, Menu, X, Receipt } from 'lucide-react';
import { useAuthStore } from '../stores/auth.store';
import toast from 'react-hot-toast';

export default function Layout() {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Déconnexion réussie');
  };

  // Navigation principale (bottom bar mobile)
  const primaryNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Dépôt', href: '/dashboard/deposit', icon: ArrowDownLeft },
    { name: 'Retrait', href: '/dashboard/withdrawal', icon: ArrowUpRight },
    { name: 'Transactions', href: '/dashboard/transactions', icon: Receipt },
  ];

  // Navigation secondaire (menu burger)
  const secondaryNavigation = [
    { name: 'Portefeuille', href: '/dashboard/wallet', icon: Wallet },
    { name: 'Trading', href: '/dashboard/trade', icon: TrendingUp },
    { name: 'Paramètres', href: '/dashboard/settings', icon: Settings },
  ];

  const adminNavigation = user?.role === 'SUPER_ADMIN' 
    ? [{ name: 'Admin', href: '/dashboard/admin', icon: Shield }]
    : [];

  const allNavigation = [
    ...primaryNavigation,
    ...secondaryNavigation,
    ...adminNavigation
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-slate-900 w-full overflow-x-hidden">

      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 w-full">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center shrink-0">
              <img
                src="/public/logo-nobg.PNG"
                alt="Tisinday logo"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full pl-1 pr-3 py-1">
                <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {user?.username?.charAt(0).toUpperCase()}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm text-slate-300 font-medium hidden sm:inline">
                    {user?.username}
                  </span>
                  {user?.role === 'SUPER_ADMIN' && (
                    <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-primary/20 border border-primary/40 rounded text-[10px] font-bold text-primary">
                      <Shield size={10} />
                      ADMIN
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-slate-400 hover:text-red-400 transition-colors group"
                title="Déconnexion"
              >
                <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
                <span className="hidden sm:inline text-sm">Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Burger */}
      {mobileMenuOpen && (
        <>
          {/* Overlay avec backdrop blur */}
          <div 
            className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-fadeIn"
            onClick={closeMobileMenu}
          >
            {/* Menu slide */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-72 bg-slate-800/95 backdrop-blur-xl border-l border-slate-700 shadow-2xl animate-slideInRight"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header du menu avec gradient */}
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20"></div>
                <div className="relative flex items-center justify-between p-4 border-b border-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <Menu className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="text-white font-semibold">Menu</h2>
                  </div>
                  <button 
                    onClick={closeMobileMenu}
                    className="p-2 hover:bg-slate-700/50 rounded-lg transition-all hover:rotate-90 duration-300"
                  >
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Items du menu avec animations */}
              <nav className="p-4 space-y-2">
                {[...secondaryNavigation, ...adminNavigation].map((item, index) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href ||
                                 (item.href.includes('/admin') && location.pathname.includes('/admin'));
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={closeMobileMenu}
                      className={`group flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 animate-slideInRight ${
                        isActive
                          ? 'bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/25 scale-105'
                          : 'text-slate-300 hover:bg-slate-700/50 hover:translate-x-1'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className={`p-2 rounded-lg transition-all ${
                        isActive 
                          ? 'bg-white/20' 
                          : 'bg-slate-700/50 group-hover:bg-slate-600/50'
                      }`}>
                        <Icon size={18} />
                      </div>
                      <span className="font-medium">{item.name}</span>
                      {item.name === 'Admin' && (
                        <span className="ml-auto px-2 py-1 bg-white/10 text-xs rounded-full font-bold border border-white/20">
                          SA
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </>
      )}

      {/* Bottom Navigation - Design Ultra Moderne */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40">
        {/* Glassmorphism background */}
        <div className="absolute inset-0 bg-slate-800/80 backdrop-blur-xl border-t border-slate-700/50"></div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>

        {/* Navigation items */}
        <div className="relative flex justify-around items-center px-2 py-2">
          {primaryNavigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className="relative flex flex-col items-center gap-1 flex-1 group"
              >
                {/* Active indicator - Ligne du haut */}
                {isActive && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 bg-gradient-to-r from-primary via-purple-500 to-primary rounded-full animate-shimmer" style={{height:"0.5px"}}></div>
                )}

                {/* Icon container avec effet 3D */}
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-br from-primary to-purple-600 shadow-lg shadow-primary/40 scale-110'
                    : 'bg-slate-700/50 group-hover:bg-slate-700 group-hover:scale-105'
                }`}>
                  {/* Glow effect for active */}
                  {isActive && (
                    <div className="absolute inset-0 bg-primary rounded-2xl blur-xl opacity-60 animate-pulse"></div>
                  )}
                  
                  <Icon 
                    size={20} 
                    className={`relative z-10 transition-all duration-300 ${
                      isActive 
                        ? 'text-white' 
                        : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </div>

                {/* Label */}
                <span className={`text-[10px] font-medium transition-all duration-300 ${
                  isActive 
                    ? 'text-primary font-semibold' 
                    : 'text-slate-400 group-hover:text-slate-300'
                }`}>
                  {item.name}
                </span>

                {/* Active dot indicator */}
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full animate-ping"></div>
                )}
              </Link>
            );
          })}
          
          {/* Menu Button - Special Design */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="relative flex flex-col items-center gap-1 flex-1 group"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-600 group-hover:from-primary/20 group-hover:to-purple-600/20 transition-all duration-300 group-hover:scale-105 border border-slate-600/50 group-hover:border-primary/50">
              {/* Animated dots */}
              <div className="absolute top-1 right-1 flex gap-0.5">
                <div className="w-1 h-1 rounded-full bg-primary animate-pulse"></div>
                <div className="w-1 h-1 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              </div>
              
              <Menu 
                size={20} 
                className="text-slate-300 group-hover:text-primary transition-colors duration-300"
              />
            </div>
            
            <span className="text-[10px] font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
              Menu
            </span>
          </button>
        </div>
      </nav>

      {/* Desktop sidebar */}
      <div className="flex">
        <aside className="hidden md:flex md:flex-col w-64 bg-slate-800 min-h-screen border-r border-slate-700 shrink-0">
          <nav className="flex-1 px-4 py-6 space-y-2">
            {allNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href ||
                             (item.href.includes('/admin') && location.pathname.includes('/admin'));
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                  {item.name === 'Admin' && (
                    <span className="ml-auto px-1.5 py-0.5 bg-primary-dark text-xs rounded">
                      SA
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-4 pb-24 md:pb-8 md:p-8 min-w-0 w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>

      {/* Styles pour les animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}