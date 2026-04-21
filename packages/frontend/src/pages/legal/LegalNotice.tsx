
import Header from '../../components/landing/Header';
import Footer from '../../components/landing/Footer';

export default function LegalNotice() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">
            Mentions Légales
          </h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Éditeur du site</h2>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <p className="text-slate-300 leading-relaxed">
                  <strong className="text-white">Raison sociale :</strong> Tisinday Exchange SARL<br />
                  <strong className="text-white">Siège social :</strong> Antananarivo, Madagascar<br />
                  <strong className="text-white">Capital social :</strong> 10 000 000 MGA<br />
                  <strong className="text-white">Numéro d'immatriculation :</strong> XXX XXX XXX<br />
                  <strong className="text-white">Email :</strong> contact@tisinday.com<br />
                  <strong className="text-white">Téléphone :</strong> +261 34 00 000 00
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Directeur de la publication</h2>
              <p className="text-slate-300 leading-relaxed">
                Le directeur de la publication est le représentant légal de Tisinday Exchange SARL.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Hébergement</h2>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <p className="text-slate-300 leading-relaxed">
                  <strong className="text-white">Hébergeur :</strong> [Nom de l'hébergeur]<br />
                  <strong className="text-white">Adresse :</strong> [Adresse complète]<br />
                  <strong className="text-white">Téléphone :</strong> [Numéro de téléphone]<br />
                  <strong className="text-white">Site web :</strong> [URL de l'hébergeur]
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Propriété intellectuelle</h2>
              <p className="text-slate-300 leading-relaxed">
                L'ensemble du contenu de ce site (textes, images, logos, graphiques, etc.) est la propriété exclusive de Tisinday Exchange ou de ses partenaires. Toute reproduction, distribution, modification ou utilisation sans autorisation préalable est strictement interdite et peut faire l'objet de poursuites judiciaires.
              </p>
              <p className="text-slate-300 leading-relaxed mt-4">
                Les marques, logos et signes distinctifs reproduits sur ce site sont protégés au titre de la propriété intellectuelle.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Protection des données personnelles</h2>
              <p className="text-slate-300 leading-relaxed">
                Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données personnelles.
              </p>
              <p className="text-slate-300 leading-relaxed mt-4">
                Pour plus d'informations, consultez notre <a href="/legal/privacy" className="text-primary hover:underline">Politique de Confidentialité</a>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Cookies</h2>
              <p className="text-slate-300 leading-relaxed">
                Ce site utilise des cookies pour améliorer votre expérience et assurer le bon fonctionnement de la plateforme. Pour en savoir plus, consultez notre <a href="/legal/cookies" className="text-primary hover:underline">Politique des Cookies</a>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Responsabilité</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Tisinday Exchange s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, nous ne pouvons garantir :
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                <li>L'exactitude, la précision ou l'exhaustivité des informations</li>
                <li>L'absence d'interruption ou d'erreur dans le fonctionnement du site</li>
                <li>L'absence de virus ou autres composants nuisibles</li>
              </ul>
              <p className="text-slate-300 leading-relaxed mt-4">
                L'utilisateur est seul responsable de l'utilisation qu'il fait des informations et contenus présents sur le site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Liens hypertextes</h2>
              <p className="text-slate-300 leading-relaxed">
                Ce site peut contenir des liens vers d'autres sites. Tisinday Exchange n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou leur politique de confidentialité.
              </p>
              <p className="text-slate-300 leading-relaxed mt-4">
                La création de liens hypertextes vers le site de Tisinday Exchange est soumise à notre autorisation préalable écrite.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Droit applicable et juridiction</h2>
              <p className="text-slate-300 leading-relaxed">
                Les présentes mentions légales sont régies par le droit malgache. En cas de litige, et à défaut d'accord amiable, les tribunaux de Madagascar seront seuls compétents.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Réglementation financière</h2>
              <p className="text-slate-300 leading-relaxed">
                Tisinday Exchange opère conformément aux réglementations en vigueur concernant les services de paiement et l'échange de crypto-monnaies. Les utilisateurs sont informés des risques associés au trading de crypto-monnaies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Contact</h2>
              <p className="text-slate-300 leading-relaxed">
                Pour toute question concernant ces mentions légales :
                <br />
                Email : legal@tisinday.com
                <br />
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