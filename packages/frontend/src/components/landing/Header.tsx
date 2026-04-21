import { Link } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../stores/auth.store';
import toast from 'react-hot-toast';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    toast.success('Déconnexion réussie');
    setMobileMenuOpen(false);
  };

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Fonctionnalités', href: '#features' },
    { name: 'Comment ça marche', href: '#how-it-works' },
    { name: 'Sécurité', href: '#security' },
  ];

  return (
    <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img src="/public/logo-nobg.PNG" alt="Tisinday logo" className="h-9 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className="text-slate-300 hover:text-primary transition">
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA — connecté ou non */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Avatar + username */}
                <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full pl-1 pr-3 py-1">
                  <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {user?.username?.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm text-slate-300 font-medium">{user?.username}</span>
                </div>

                <Link
                  to="/dashboard"
                  className="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition text-sm font-medium"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                <button
                    onClick={handleLogout} title='Déconnexion'
                    className="w-full flex items-center px-2 justify-center gap-2 py-2 text-red-400 hover:text-red-300 border border-red-400/30 rounded-lg transition"
                  >
                    <LogOut size={18} />
                  </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white transition">
                  Connexion
                </Link>
                <Link to="/register" className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition">
                  S'inscrire
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white p-1">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700 w-full">
          <div className="px-4 py-4 space-y-3">
            {navigation.map((item) => (
              
              <a key={item.name}
                href={item.href}
                className="block text-slate-300 hover:text-primary transition py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}

            <div className="pt-4 border-t border-slate-700 space-y-2">
              {isAuthenticated ? (
                <>
                  {/* Avatar mobile */}
                  <div className="flex items-center gap-2 py-2">
                    <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {user?.username?.charAt(0).toUpperCase()}
                    </span>
                    <span className="text-slate-300 font-medium">{user?.username}</span>
                  </div>

                  <Link
                    to="/dashboard"
                    className="flex items-center justify-center gap-2 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-2 text-red-400 hover:text-red-300 border border-red-400/30 rounded-lg transition"
                  >
                    <LogOut size={16} />
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block text-center py-2 text-slate-300 hover:text-white transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/register"
                    className="block text-center py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    S'inscrire
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}