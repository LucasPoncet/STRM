import React from "react";

const CGU: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-[#172554]">
      <h1 className="text-4xl font-bold text-center mb-8">
        Conditions Générales d'Utilisation
      </h1>

      {/* Présentation du site */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">1. Présentation du site</h2>
        <p>
          Le site <strong>STRM</strong> est édité par la société{" "}
          <strong>STRM</strong>, spécialisée dans les travaux d’installation
          électrique.
        </p>
        <p>
          <strong>Siège social :</strong> [Adresse complète]
        </p>
        <p>
          <strong>Numéro d’immatriculation :</strong> [Numéro SIRET]
        </p>
        <p>
          <strong>Directeur de publication :</strong> [Nom du responsable]
        </p>
        <p>
          <strong>Contact :</strong> [Email et téléphone]
        </p>
      </section>

      {/* Acceptation des CGU */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">
          2. Acceptation des conditions d'utilisation
        </h2>
        <p>
          L'accès et l'utilisation du site impliquent l'acceptation pleine et
          entière des présentes CGU. STRM se réserve le droit de modifier ces
          conditions à tout moment.
        </p>
      </section>

      {/* Description des services */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">
          3. Description des services fournis
        </h2>
        <p>
          Le site a pour objet de fournir des informations sur les activités et
          services de STRM. STRM s'efforce de fournir des informations précises
          mais ne garantit pas l’exactitude de celles-ci.
        </p>
      </section>

      {/* Propriété intellectuelle */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">4. Propriété intellectuelle</h2>
        <p>
          Tous les contenus présents sur le site (textes, images, vidéos, logos)
          sont protégés par le droit de la propriété intellectuelle et sont la
          propriété exclusive de STRM. Toute reproduction est interdite sans
          autorisation préalable.
        </p>
      </section>

      {/* Responsabilité */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">5. Responsabilité</h2>
        <p>
          STRM ne peut être tenue responsable des dommages résultant de
          l'utilisation du site. L'utilisateur est responsable de son équipement
          et de son accès Internet.
        </p>
      </section>

      {/* Données personnelles */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">
          6. Protection des données personnelles
        </h2>
        <p>
          STRM collecte et traite certaines données personnelles conformément au
          RGPD. Vous pouvez exercer vos droits d'accès et de rectification en
          contactant <strong>[Email]</strong>.
        </p>
      </section>

      {/* Cookies */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">7. Cookies</h2>
        <p>
          Le site utilise des cookies pour améliorer l'expérience utilisateur.
          Vous pouvez configurer votre navigateur pour refuser les cookies.
        </p>
      </section>

      {/* Liens hypertextes */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">8. Liens hypertextes</h2>
        <p>
          STRM n'est pas responsable du contenu des sites vers lesquels pointent
          des liens présents sur ce site.
        </p>
      </section>

      {/* Droit applicable */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">9. Droit applicable</h2>
        <p>
          Les présentes CGU sont régies par le droit français. En cas de litige,
          les tribunaux compétents sont ceux du siège social de STRM.
        </p>
      </section>
    </div>
  );
};

export default CGU;
