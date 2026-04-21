
import Header from '../../components/landing/Header';
import Footer from '../../components/landing/Footer';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">
            Politique des Cookies
          </h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Qu'est-ce qu'un cookie ?</h2>
              <p className="text-slate-300 leading-relaxed">
                Un cookie est un petit fichier texte stocké sur votre appareil lorsque vous visitez notre site. Les cookies nous aident à améliorer votre expérience et à sécuriser la plateforme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Types de cookies utilisés</h2>
              
              <div className="space-y-6">
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Cookies essentiels</h3>
                  <p className="text-slate-300 mb-3">
                    Ces cookies sont nécessaires au fonctionnement de la plateforme. Ils ne peuvent pas être désactivés.
                  </p>
                  <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                    <li>Session d'authentification</li>
                    <li>Panier d'échange</li>
                    <li>Préférences de sécurité</li>
                    <li>Protection CSRF</li>
                  </ul>
                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Cookies analytiques</h3>
                  <p className="text-slate-300 mb-3">
                    Ces cookies nous aident à comprendre comment vous utilisez la plateforme.
                  </p>
                  <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                    <li>Pages visitées</li>
                    <li>Durée de session</li>
                    <li>Taux de conversion</li>
                    <li>Erreurs rencontrées</li>
                  </ul>
                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Cookies de préférence</h3>
                  <p className="text-slate-300 mb-3">
                    Ces cookies mémorisent vos choix et préférences.
                  </p>
                  <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                    <li>Langue préférée</li>
                    <li>Devise d'affichage</li>
                    <li>Thème (clair/sombre)</li>
                    <li>Préférences de trading</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Durée de conservation</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                La durée de conservation varie selon le type de cookie :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li><strong>Cookies de session :</strong> supprimés à la fermeture du navigateur</li>
                <li><strong>Cookies persistants :</strong> 7 jours à 1 an selon leur fonction</li>
                <li><strong>Cookies d'authentification :</strong> 7 jours (durée de la session)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Gestion des cookies</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Vous pouvez gérer vos préférences de cookies de plusieurs façons :
              </p>
              
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-white mb-3">Via votre navigateur</h3>
                <p className="text-slate-300 mb-3">
                  Tous les navigateurs permettent de gérer les cookies :
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                  <li>Chrome : Paramètres → Confidentialité et sécurité → Cookies</li>
                  <li>Firefox : Options → Vie privée et sécurité → Cookies</li>
                  <li>Safari : Préférences → Confidentialité → Cookies</li>
                  <li>Edge : Paramètres → Cookies et autorisations de site</li>
                </ul>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Via nos paramètres</h3>
                <p className="text-slate-300">
                  Vous pouvez également gérer vos préférences dans les paramètres de votre compte (cookies analytiques et de préférence uniquement - les cookies essentiels ne peuvent pas être désactivés).
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Impact de la désactivation</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Si vous désactivez certains cookies :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Certaines fonctionnalités peuvent ne pas fonctionner correctement</li>
                <li>Vos préférences ne seront pas mémorisées</li>
                <li>Vous devrez vous reconnecter à chaque visite</li>
                <li>L'expérience utilisateur peut être dégradée</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Cookies tiers</h2>
              <p className="text-slate-300 leading-relaxed">
                Nous n'utilisons pas de cookies publicitaires tiers. Cependant, certains services intégrés (comme les outils d'analyse) peuvent déposer leurs propres cookies. Nous veillons à ce que ces partenaires respectent les mêmes standards de protection des données.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Mise à jour de cette politique</h2>
              <p className="text-slate-300 leading-relaxed">
                Cette politique peut être mise à jour pour refléter les changements dans notre utilisation des cookies ou les exigences légales. Nous vous informerons de tout changement significatif.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Contact</h2>
              <p className="text-slate-300 leading-relaxed">
                Pour toute question concernant notre utilisation des cookies :
                <br />
                Email : privacy@tisinday.com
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
