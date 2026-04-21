import { Outlet, Link, useLocation } from 'react-router-dom';
import { DollarSign, Receipt, Users, Settings as SettingsIcon } from 'lucide-react';

interface AdminMenuItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

export default function AdminLayout() {
  const location = useLocation();

  const adminMenu: AdminMenuItem[] = [
    { 
      name: 'Taux de change', 
      href: '/dashboard/admin/exchange-rates', 
      icon: DollarSign,
      description: 'Gérer les taux de conversion'
    },
    { 
      name: 'Transactions', 
      href: '/dashboard/admin/transactions', 
      icon: Receipt,
      description: 'Gérer toutes les transactions'
    },
    // Vous pouvez ajouter d'autres sections admin ici
    // { 
    //   name: 'Utilisateurs', 
    //   href: '/dashboard/admin/users', 
    //   icon: Users,
    //   description: 'Gérer les utilisateurs'
    // },
  ];

  return (
    <div className="space-y-6">
      {/* En-tête Admin */}
      <h1 className="text-3xl font-bold text-white mb-2">
        Panneau d'Administration
      </h1>

      {/* Menu de navigation admin */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminMenu.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group relative overflow-hidden rounded-lg border transition-all ${
                isActive
                  ? 'bg-primary/10 border-primary shadow-lg shadow-primary/20'
                  : 'bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary/20' 
                      : 'bg-slate-700 group-hover:bg-slate-600'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isActive ? 'text-primary' : 'text-slate-300 group-hover:text-primary'
                    }`} />
                  </div>
                  <h3 className={`font-semibold transition-colors ${
                    isActive ? 'text-primary' : 'text-slate-200 group-hover:text-white'
                  }`}>
                    {item.name}
                  </h3>
                </div>
                <p className={`text-sm transition-colors ${
                  isActive ? 'text-slate-300' : 'text-slate-400 group-hover:text-slate-300'
                }`}>
                  {item.description}
                </p>
              </div>
              
              {/* Indicateur actif */}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary"></div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Contenu de la page admin */}
      <div>
        <Outlet />
      </div>
    </div>
  );
}