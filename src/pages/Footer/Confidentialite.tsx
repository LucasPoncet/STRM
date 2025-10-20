import React from "react";

const Confidentialite: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-[#172554]">
      <h1 className="text-4xl font-bold text-center mb-8">
        Politique de Confidentialité
      </h1>

      {/* Introduction */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">1. Introduction</h2>
        <p>
          La société <strong>STRM</strong> attache une grande importance à la
          protection de vos données personnelles. Cette politique de
          confidentialité vous informe sur la collecte, l'utilisation et la
          protection de vos informations lorsque vous utilisez notre site.
        </p>
      </section>

      {/* Données collectées */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">2. Données collectées</h2>
        <p>Nous collectons différentes catégories de données :</p>
        <ul className="list-disc list-inside ml-4">
          <li>
            <strong>Informations d'identification :</strong> nom, prénom,
            adresse e-mail, numéro de téléphone.
          </li>
          <li>
            <strong>Données de connexion :</strong> adresse IP, type de
            navigateur, durée de connexion.
          </li>
          <li>
            <strong>Données de navigation :</strong> pages visitées,
            interactions avec le site.
          </li>
        </ul>
      </section>

      {/* Utilisation des données */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">3. Utilisation des données</h2>
        <p>Les données collectées sont utilisées pour :</p>
        <ul className="list-disc list-inside ml-4">
          <li>Répondre à vos demandes et améliorer nos services.</li>
          <li>
            Envoyer des communications sous réserve de votre consentement.
          </li>
          <li>Assurer la sécurité et la conformité légale du site.</li>
        </ul>
      </section>

      {/* Partage des données */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">4. Partage des données</h2>
        <p>
          Vos données personnelles ne sont pas vendues. Elles peuvent être
          partagées avec :
        </p>
        <ul className="list-disc list-inside ml-4">
          <li>Nos prestataires pour l’hébergement et la gestion du site.</li>
          <li>Les autorités légales si la loi l’exige.</li>
        </ul>
      </section>

      {/* Sécurité des données */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">5. Sécurité des données</h2>
        <p>
          Nous appliquons des mesures de sécurité strictes pour protéger vos
          informations contre tout accès non autorisé ou toute fuite de données.
        </p>
      </section>

      {/* Droits des utilisateurs */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">6. Vos droits</h2>
        <p>Conformément au RGPD, vous disposez des droits suivants :</p>
        <ul className="list-disc list-inside ml-4">
          <li>
            <strong>Droit d’accès :</strong> consulter les données vous
            concernant.
          </li>
          <li>
            <strong>Droit de rectification :</strong> corriger des informations
            erronées.
          </li>
          <li>
            <strong>Droit à l’effacement :</strong> demander la suppression de
            vos données.
          </li>
          <li>
            <strong>Droit à la limitation :</strong> restreindre temporairement
            l’usage de vos données.
          </li>
          <li>
            <strong>Droit d’opposition :</strong> refuser l’utilisation de vos
            données à certaines fins.
          </li>
          <li>
            <strong>Droit à la portabilité :</strong> récupérer vos données dans
            un format exploitable.
          </li>
        </ul>
        <p className="mt-4">
          Pour exercer vos droits, contactez-nous à l'adresse suivante :{" "}
          <strong>[Adresse e-mail de contact]</strong>.
        </p>
      </section>

      {/* Cookies */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">7. Cookies</h2>
        <p>
          Notre site utilise des cookies pour optimiser votre expérience. Vous
          pouvez les désactiver via votre navigateur.
        </p>
      </section>

      {/* Modifications de la politique */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">
          8. Modifications de la politique de confidentialité
        </h2>
        <p>
          Nous nous réservons le droit de modifier cette politique. Les mises à
          jour seront publiées sur cette page.
        </p>
      </section>

      {/* Contact */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">9. Contact</h2>
        <p>
          Pour toute question relative à cette politique de confidentialité,
          contactez-nous à : <strong>[Adresse e-mail de contact]</strong>.
        </p>
      </section>
    </div>
  );
};
export default Confidentialite;
