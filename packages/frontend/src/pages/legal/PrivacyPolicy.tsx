
import Header from '../../components/landing/Header';
import Footer from '../../components/landing/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">
            Politique de Confidentialité (RGPD)
          </h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
              <p className="text-slate-300 leading-relaxed">
                Tisinday Exchange s'engage à protéger votre vie privée et vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD). Cette politique explique comment nous collectons, utilisons et protégeons vos informations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Responsable du traitement</h2>
              <p className="text-slate-300 leading-relaxed">
                Tisinday Exchange<br />
                Adresse : Antananarivo, Madagascar<br />
                Email : privacy@tisinday.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Données collectées</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Nous collectons les données suivantes :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li><strong>Données d'identification :</strong> nom, prénom, email, nom d'utilisateur</li>
                <li><strong>Données de connexion :</strong> adresse IP, logs de connexion</li>
                <li><strong>Données de transaction :</strong> historique des échanges, portefeuilles</li>
                <li><strong>Données de sécurité :</strong> mot de passe hashé, code 2FA</li>
                <li><strong>Données techniques :</strong> cookies, type de navigateur, système d'exploitation</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Finalités du traitement</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Vos données sont utilisées pour :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Gérer votre compte et authentification</li>
                <li>Exécuter vos transactions</li>
                <li>Assurer la sécurité de la plateforme</li>
                <li>Respecter nos obligations légales (KYC, AML)</li>
                <li>Améliorer nos services</li>
                <li>Vous envoyer des notifications importantes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Base légale du traitement</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Le traitement de vos données repose sur :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Votre consentement explicite</li>
                <li>L'exécution du contrat de service</li>
                <li>Le respect d'obligations légales</li>
                <li>Notre intérêt légitime (sécurité, amélioration des services)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Durée de conservation</h2>
              <p className="text-slate-300 leading-relaxed">
                Vos données sont conservées pendant la durée de votre compte actif, plus 5 ans après sa fermeture pour respecter nos obligations légales. Les données de transaction sont conservées 10 ans conformément aux réglementations financières.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Partage des données</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Vos données peuvent être partagées avec :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Nos prestataires de services (hébergement, paiement)</li>
                <li>Les autorités légales sur demande officielle</li>
                <li>Nos partenaires de conformité (KYC/AML)</li>
              </ul>
              <p className="text-slate-300 leading-relaxed mt-4">
                Nous ne vendons jamais vos données à des tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Vos droits RGPD</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Vous disposez des droits suivants :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                <li><strong>Droit à l'effacement :</strong> supprimer vos données ("droit à l'oubli")</li>
                <li><strong>Droit à la limitation :</strong> limiter le traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong>Droit de retirer votre consentement</strong> à tout moment</li>
              </ul>
              <p className="text-slate-300 leading-relaxed mt-4">
                Pour exercer ces droits, contactez : privacy@tisinday.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Sécurité des données</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Nous mettons en œuvre des mesures de sécurité robustes :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>Cryptage SSL/TLS pour toutes les communications</li>
                <li>Hashage bcrypt pour les mots de passe</li>
                <li>Authentification à deux facteurs (2FA)</li>
                <li>Stockage sécurisé des données sensibles</li>
                <li>Audits de sécurité réguliers</li>
                <li>Surveillance 24/7 des systèmes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Cookies</h2>
              <p className="text-slate-300 leading-relaxed">
                Nous utilisons des cookies essentiels pour le fonctionnement de la plateforme et des cookies analytiques pour améliorer nos services. Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.
              </p>
              <p className="text-slate-300 leading-relaxed mt-4">
                Consultez notre <a href="/legal/cookies" className="text-primary hover:underline">Politique des Cookies</a> pour plus d'informations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Transferts internationaux</h2>
              <p className="text-slate-300 leading-relaxed">
                Vos données peuvent être transférées et stockées dans des pays en dehors de l'UE. Dans ce cas, nous nous assurons que des garanties appropriées sont en place conformément au RGPD (clauses contractuelles types, Privacy Shield, etc.).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">12. Réclamations</h2>
              <p className="text-slate-300 leading-relaxed">
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (CNIL) ou de votre autorité de protection des données locale.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">13. Modifications</h2>
              <p className="text-slate-300 leading-relaxed">
                Cette politique peut être mise à jour. Nous vous informerons de tout changement significatif par email ou via une notification sur la plateforme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">14. Contact DPO</h2>
              <p className="text-slate-300 leading-relaxed">
                Pour toute question concernant la protection de vos données, contactez notre Délégué à la Protection des Données (DPO) :<br />
                Email : dpo@tisinday.com<br />
                Adresse : Tisinday Exchange, Antananarivo, Madagascar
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
