import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './stores/auth.store';

import { useEffect, useState } from 'react';

// Protected pages
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Trade from './pages/Trade';
import Wallet from './pages/Wallet';
import Settings from './pages/Settings';


// Public pages
import Home from './pages/Home';

// Legal pages
import TermsOfService from './pages/legal/TermsOfService';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import CookiePolicy from './pages/legal/CookiePolicy';
import LegalNotice from './pages/legal/LegalNotice';


import Deposit from './pages/Deposit';
import Withdrawal from './pages/Withdrawal';

import ExchangeRates from './pages/admin/ExchangeRates';

import AdminLayout from './pages/admin/AdminLayout';
import AdminTransactions from './pages/admin/AdminTransactions';
import UserTransactions from './pages/UserTransactions';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const [hydrated, setHydrated] = useState(useAuthStore.persist.hasHydrated());

  useEffect(() => {
    if (hydrated) return;
    const unsub = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    return () => unsub();
  }, []);

  if (!hydrated) return <div className="min-h-screen bg-slate-900" />;

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const [hydrated, setHydrated] = useState(useAuthStore.persist.hasHydrated());

  useEffect(() => {
    if (hydrated) return;
    const unsub = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    return () => unsub();
  }, []);

  if (!hydrated) return <div className="min-h-screen bg-slate-900" />;

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path="/register" element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } />
        
        {/* Legal routes */}
        <Route path="/legal/terms" element={<TermsOfService />} />
        <Route path="/legal/privacy" element={<PrivacyPolicy />} />
        <Route path="/legal/cookies" element={<CookiePolicy />} />
        <Route path="/legal/notice" element={<LegalNotice />} />
        
        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="deposit" element={<Deposit maxWidth=''/>} /> {/* NOUVEAU */}
          <Route path="withdrawal" element={<Withdrawal maxWidth=''/>} /> {/* NOUVEAU */}
          <Route path="trade" element={<Trade />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="settings" element={<Settings />} />
          <Route path="transactions" element={<UserTransactions />} />
          {/* Routes admin */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/dashboard/admin/exchange-rates" replace />} />
            <Route path="exchange-rates" element={<ExchangeRates />} />
            <Route path="transactions" element={<AdminTransactions />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
