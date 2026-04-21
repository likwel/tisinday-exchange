
import { Link } from 'react-router-dom';
import { TrendingUp, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* À propos */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/public/logo-nobg.PNG" alt="Tisinday logo" className="h-9 w-full object-contain" />
            </Link>
            <p className="text-slate-400 text-sm">
              La plateforme d'échange de crypto-monnaies la plus sécurisée et intuitive.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-slate-400 hover:text-primary transition text-sm">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-400 hover:text-primary transition text-sm">
                  Comment ça marche
                </a>
              </li>
              <li>
                <a href="#security" className="text-slate-400 hover:text-primary transition text-sm">
                  Sécurité
                </a>
              </li>
              <li>
                <Link to="/login" className="text-slate-400 hover:text-primary transition text-sm">
                  Connexion
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/legal/terms" className="text-slate-400 hover:text-primary transition text-sm">
                  Conditions d'utilisation
                </Link>
              </li>
              <li>
                <Link to="/legal/privacy" className="text-slate-400 hover:text-primary transition text-sm">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link to="/legal/cookies" className="text-slate-400 hover:text-primary transition text-sm">
                  Politique des cookies
                </Link>
              </li>
              <li>
                <Link to="/legal/notice" className="text-slate-400 hover:text-primary transition text-sm">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-slate-400">
                <Mail size={16} className="mt-0.5 text-primary" />
                <span>contact@tisinday.com</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-slate-400">
                <Phone size={16} className="mt-0.5 text-primary" />
                <span>+261 34 00 000 00</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-slate-400">
                <MapPin size={16} className="mt-0.5 text-primary" />
                <span>Antananarivo, Madagascar</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © {currentYear} Tisinday Exchange. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-primary transition text-sm">
                Facebook
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition text-sm">
                Twitter
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition text-sm">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
