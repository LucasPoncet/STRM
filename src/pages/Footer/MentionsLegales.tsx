import React from "react";

const MentionsLegales: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-[#172554]">
      <h1 className="text-4xl font-bold text-center mb-8">Mentions Légales</h1>

      {/* Éditeur du site */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">1. Éditeur du site</h2>
        <p>
          <strong>Dénomination sociale :</strong> STRM
        </p>
        <p>
          <strong>Forme juridique :</strong> [Préciser la forme juridique]
        </p>
        <p>
          <strong>Capital social :</strong> [Indiquer le montant]
        </p>
        <p>
          <strong>Siège social :</strong> [Adresse complète]
        </p>
        <p>
          <strong>Numéro SIRET :</strong> [Numéro d'immatriculation]
        </p>
        <p>
          <strong>Numéro TVA :</strong> [Si applicable]
        </p>
        <p>
          <strong>Responsable de la publication :</strong> [Nom du responsable]
        </p>
        <p>
          <strong>Contact :</strong> [Email et téléphone]
        </p>
      </section>

      {/* Hébergeur */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">2. Hébergement</h2>
        <p>
          <strong>Nom de l’hébergeur :</strong> [Nom]
        </p>
        <p>
          <strong>Adresse :</strong> [Adresse complète]
        </p>
        <p>
          <strong>Contact :</strong> [Téléphone / Email]
        </p>
      </section>

      {/* Propriété intellectuelle */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">3. Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus du site (textes, images, graphismes, vidéos,
          etc.) est la propriété exclusive de STRM, sauf mention contraire.
          Toute reproduction ou modification est interdite sans autorisation
          écrite.
        </p>
      </section>

      {/* Données personnelles */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">4. Données personnelles</h2>
        <p>
          Les données collectées sur ce site sont utilisées pour [préciser
          l'utilisation]. Conformément à la loi RGPD, vous pouvez exercer vos
          droits d'accès, de rectification et de suppression des données en
          contactant <strong>[Email de contact]</strong>.
        </p>
      </section>

      {/* Cookies */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">5. Cookies</h2>
        <p>
          Ce site utilise des cookies pour améliorer l'expérience utilisateur.
          Vous pouvez configurer votre navigateur pour bloquer les cookies.
        </p>
      </section>

      {/* Liens hypertextes */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">6. Liens hypertextes</h2>
        <p>
          STRM n’est pas responsable des contenus des sites liés depuis ce site.
          Tout lien vers ce site doit être préalablement autorisé.
        </p>
      </section>

      {/* Responsabilité */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">7. Responsabilité</h2>
        <p>
          STRM s'efforce d'assurer l'exactitude des informations, mais ne peut
          être tenu responsable des erreurs éventuelles. L'utilisateur est seul
          responsable de l'usage des informations fournies sur le site.
        </p>
      </section>

      {/* Droit applicable */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">8. Droit applicable</h2>
        <p>
          Ces mentions légales sont régies par le droit français. En cas de
          litige, la juridiction compétente sera celle du siège social de STRM.
        </p>
      </section>
    </div>
  );
};

export default MentionsLegales;
