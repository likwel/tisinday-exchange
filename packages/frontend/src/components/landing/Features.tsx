
import { Smartphone, Zap, Shield, Clock, Percent, Headphones } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Smartphone,
      title: 'Mobile Money accepté',
      description: 'MVola, Orange Money et Airtel Money - Utilisez votre argent mobile préféré.',
    },
    {
      icon: Zap,
      title: 'Conversion instantanée',
      description: 'Recevez vos crypto en 5-15 minutes après validation du paiement.',
    },
    {
      icon: Shield,
      title: '100% sécurisé',
      description: 'Authentification 2FA et vérification des transactions pour votre sécurité.',
    },
    {
      icon: Percent,
      title: 'Sans frais cachés',
      description: '0% de frais de transaction. Le taux affiché est le taux final.',
    },
    {
      icon: Clock,
      title: 'Service 24/7',
      description: 'Déposez et retirez à tout moment, même le weekend et les jours fériés.',
    },
    {
      icon: Headphones,
      title: 'Support réactif',
      description: 'Notre équipe répond à toutes vos questions en moins de 30 minutes.',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 bg-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pourquoi choisir <span className="text-primary">Tisinday</span> ?
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            La solution la plus simple pour acheter et vendre des crypto-monnaies à Madagascar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-slate-900 border border-slate-700 rounded-xl p-6 hover:border-primary/50 transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
