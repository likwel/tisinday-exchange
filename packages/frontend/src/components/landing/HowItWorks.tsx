
import { UserPlus, Smartphone, Send, CheckCircle, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const buySteps = [
    {
      icon: UserPlus,
      title: 'Créez une demande',
      description: 'Indiquez le montant MGA et votre adresse wallet (Binance, Trust Wallet, etc.)',
    },
    {
      icon: Smartphone,
      title: 'Payez en Mobile Money',
      description: 'Envoyez le montant à notre numéro MVola/Orange/Airtel indiqué',
    },
    {
      icon: Send,
      title: 'Confirmez le paiement',
      description: 'Envoyez le numéro de référence Mobile Money pour validation',
    },
    {
      icon: CheckCircle,
      title: 'Recevez vos crypto',
      description: 'Vos crypto arrivent sur votre wallet en 5-15 minutes',
    },
  ];

  const sellSteps = [
    {
      icon: UserPlus,
      title: 'Créez une demande',
      description: 'Indiquez le montant crypto et votre numéro Mobile Money',
    },
    {
      icon: Send,
      title: 'Envoyez vos crypto',
      description: 'Transférez vos crypto à l\'adresse Tisinday fournie',
    },
    {
      icon: CheckCircle,
      title: 'Validation automatique',
      description: 'Nous vérifions la transaction sur la blockchain',
    },
    {
      icon: Smartphone,
      title: 'Recevez Mobile Money',
      description: 'Votre Mobile Money arrive en 5-15 minutes',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Service d'échange simple entre Mobile Money et Crypto
          </p>
        </div>

        {/* ACHAT */}
        <div className="mb-16">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Smartphone className="text-green-500" size={20} />
            </div>
            <h3 className="text-2xl font-bold text-white">Acheter des crypto (Mobile Money → Crypto)</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {buySteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 h-full">
                    <div className="relative inline-block mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                        <Icon className="text-white" size={24} />
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-slate-900 border-2 border-green-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                        {index + 1}
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">{step.title}</h4>
                    <p className="text-slate-400 text-sm">{step.description}</p>
                  </div>
                  {index < buySteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-green-500 to-transparent -z-10"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* VENTE */}
        <div>
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <Send className="text-red-500" size={20} />
            </div>
            <h3 className="text-2xl font-bold text-white">Vendre des crypto (Crypto → Mobile Money)</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sellSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 h-full">
                    <div className="relative inline-block mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                        <Icon className="text-white" size={24} />
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-slate-900 border-2 border-red-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                        {index + 1}
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">{step.title}</h4>
                    <p className="text-slate-400 text-sm">{step.description}</p>
                  </div>
                  {index < sellSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-red-500 to-transparent -z-10"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-slate-800 border border-slate-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Prêt à faire votre premier échange ?
            </h3>
            <p className="text-slate-400 mb-6">
              Rejoignez des centaines de malgaches qui échangent déjà avec Tisinday
            </p>
            <a
              href="/register"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition"
            >
              <span>Créer un compte gratuit</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
