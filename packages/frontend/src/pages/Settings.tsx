import { useState } from 'react';
import { authService } from '../services/api';
import { Shield, Key } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../stores/auth.store';

export default function Settings() {
  const { user } = useAuthStore();
  const [qrData, setQrData] = useState<any>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEnable2FA = async () => {
    setLoading(true);
    try {
      const res = await authService.enable2FA();
      setQrData(res.data.data);
      toast.success('Scannez le QR code avec Google Authenticator');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.verify2FA(verificationCode);
      toast.success('2FA activé avec succès');
      setQrData(null);
      setVerificationCode('');
      window.location.reload();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Code invalide');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Paramètres</h1>

      {/* Security section */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center space-x-2">
            <Shield className="text-primary" size={24} />
            <h2 className="text-xl font-bold text-white">Sécurité</h2>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* 2FA Status */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-medium">Authentification à deux facteurs (2FA)</h3>
              <p className="text-sm text-slate-400 mt-1">
                {user?.twoFactorEnabled
                  ? 'La 2FA est activée sur votre compte'
                  : 'Ajoutez une couche de sécurité supplémentaire'}
              </p>
            </div>
            <div>
              {user?.twoFactorEnabled ? (
                <span className="px-4 py-2 bg-green-500/20 text-green-500 rounded-lg font-medium">
                  Activé
                </span>
              ) : (
                <button
                  onClick={handleEnable2FA}
                  disabled={loading}
                  className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition"
                >
                  Activer
                </button>
              )}
            </div>
          </div>

          {/* QR Code and verification */}
          {qrData && (
            <div className="bg-slate-700/50 rounded-lg p-6 space-y-4">
              <div className="text-center">
                <div className="inline-block bg-white p-4 rounded-lg">
                  <QRCodeSVG value={qrData.qrCode} size={200} />
                </div>
                <p className="text-sm text-slate-400 mt-4">
                  Scannez ce QR code avec Google Authenticator
                </p>
                <p className="text-xs text-slate-500 mt-2 font-mono">
                  Secret: {qrData.secret}
                </p>
              </div>

              <form onSubmit={handleVerify2FA} className="max-w-sm mx-auto">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Code de vérification
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white text-center text-lg tracking-wider"
                  placeholder="000000"
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition"
                >
                  Vérifier et activer
                </button>
              </form>
            </div>
          )}

          {/* Password change */}
          <div className="pt-6 border-t border-slate-700">
            <div className="flex items-center space-x-2 mb-4">
              <Key className="text-primary" size={20} />
              <h3 className="text-white font-medium">Mot de passe</h3>
            </div>
            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition">
              Changer le mot de passe
            </button>
          </div>
        </div>
      </div>

      {/* Account info */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h2 className="text-xl font-bold text-white mb-4">Informations du compte</h2>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-slate-400">Email</p>
            <p className="text-white">{user?.email}</p>
          </div>
          <div>
            <p className="text-sm text-slate-400">Nom d'utilisateur</p>
            <p className="text-white">{user?.username}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
