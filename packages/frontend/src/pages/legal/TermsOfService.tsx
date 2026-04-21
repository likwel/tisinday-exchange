
import Header from '../../components/landing/Header';
import Footer from '../../components/landing/Footer';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">
            Conditions Générales d'Utilisation
          </h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptation des conditions</h2>
              <p className="text-slate-300 leading-relaxed">
                En accédant et en utilisant la plateforme Tisinday Exchange, vous acceptez d'être lié par les présentes conditions générales d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Description du service</h2>
              <p className="text-slate-300 leading-relaxed">
                Tisinday Exchange est une plateforme d'échange de crypto-monnaies qui permet aux utilisateurs d'acheter, vendre et échanger diverses crypto-monnaies. Nous fournissons une interface sécurisée et des outils pour faciliter ces transactions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Inscription et compte utilisateur</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Pour utiliser nos services, vous devez :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Avoir au moins 18 ans</li>
                <li>Fournir des informations exactes et à jour</li>
                <li>Maintenir la sécurité de votre compte</li>
                <li>Ne pas partager vos identifiants de connexion</li>
                <li>Activer l'authentification à deux facteurs (2FA) recommandée</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Sécurité et authentification</h2>
              <p className="text-slate-300 leading-relaxed">
                Vous êtes responsable de maintenir la confidentialité de vos identifiants. Nous recommandons fortement l'activation de la 2FA. Tisinday Exchange ne sera pas responsable des pertes résultant d'un accès non autorisé à votre compte.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Frais et commissions</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Tisinday Exchange facture les frais suivants :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Frais de trading : 0.1% par transaction</li>
                <li>Frais de retrait : variables selon la crypto-monnaie</li>
                <li>Les dépôts sont gratuits</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Risques liés aux crypto-monnaies</h2>
              <p className="text-slate-300 leading-relaxed">
                Le trading de crypto-monnaies comporte des risques importants. Les prix peuvent être volatils et vous pouvez perdre tout ou partie de votre investissement. Vous reconnaissez comprendre ces risques.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Interdictions</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Il est interdit d'utiliser la plateforme pour :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Des activités illégales ou frauduleuses</li>
                <li>Le blanchiment d'argent</li>
                <li>Le financement du terrorisme</li>
                <li>La manipulation de marché</li>
                <li>L'accès non autorisé aux systèmes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Suspension et résiliation</h2>
              <p className="text-slate-300 leading-relaxed">
                Nous nous réservons le droit de suspendre ou de fermer votre compte en cas de violation de ces conditions, d'activité suspecte ou pour toute autre raison jugée nécessaire.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Limitation de responsabilité</h2>
              <p className="text-slate-300 leading-relaxed">
                Tisinday Exchange ne sera pas responsable des pertes indirectes, accessoires ou consécutives résultant de l'utilisation de nos services. Notre responsabilité est limitée au montant des frais que vous avez payés.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Modifications des conditions</h2>
              <p className="text-slate-300 leading-relaxed">
                Nous pouvons modifier ces conditions à tout moment. Les modifications seront publiées sur cette page et prendront effet immédiatement. Votre utilisation continue de la plateforme constitue votre acceptation des nouvelles conditions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Contact</h2>
              <p className="text-slate-300 leading-relaxed">
                Pour toute question concernant ces conditions, contactez-nous à :
                <br />
                Email : legal@tisinday.com
                <br />
                Adresse : Antananarivo, Madagascar
              </p>
            </section>

            <div className="mt-12 p-4 bg-slate-800 border border-slate-700 rounded-lg">
              <p className="text-sm text-slate-400">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}