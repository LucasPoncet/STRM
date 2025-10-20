import React from "react";

const Cookies: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-[#172554]">
      <h1 className="text-4xl font-bold text-center mb-8">
        Politique de Cookies
      </h1>

      {/* Introduction */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">1. Qu'est-ce qu'un cookie ?</h2>
        <p>
          Un cookie est un petit fichier texte enregistré sur votre terminal
          (ordinateur, tablette, smartphone) lorsque vous naviguez sur un site
          web. Il permet notamment de collecter des informations relatives à
          votre navigation et d'améliorer votre expérience utilisateur.
        </p>
      </section>

      {/* Types de cookies */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">2. Types de cookies utilisés</h2>
        <p>Nous utilisons plusieurs types de cookies :</p>
        <ul className="list-disc list-inside ml-4">
          <li>
            <strong>Cookies strictement nécessaires :</strong> indispensables au
            fonctionnement du site, ils ne peuvent pas être désactivés.
          </li>
          <li>
            <strong>Cookies de performance :</strong> permettent d’analyser le
            trafic du site pour améliorer ses performances.
          </li>
          <li>
            <strong>Cookies fonctionnels :</strong> utilisés pour optimiser
            votre expérience utilisateur en personnalisant certains contenus.
          </li>
          <li>
            <strong>Cookies de ciblage :</strong> utilisés par des partenaires
            publicitaires pour afficher des annonces adaptées à vos centres
            d’intérêt.
          </li>
        </ul>
      </section>

      {/* Gestion des cookies */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">3. Gestion des cookies</h2>
        <p>
          Lors de votre première visite sur notre site, un bandeau vous informe
          de l'utilisation des cookies et vous invite à les accepter ou à les
          configurer. Vous pouvez à tout moment modifier vos préférences en
          cliquant sur le lien "Paramètres des cookies" en bas de chaque page.
        </p>
        <p className="mt-4">
          Vous pouvez également configurer votre navigateur pour bloquer
          certains cookies. Cependant, certaines fonctionnalités du site
          pourraient être affectées.
        </p>
      </section>

      {/* Durée de conservation */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">4. Durée de conservation</h2>
        <p>Les cookies ont une durée de vie limitée :</p>
        <ul className="list-disc list-inside ml-4">
          <li>
            <strong>Cookies de session :</strong> expirent lorsque vous fermez
            votre navigateur.
          </li>
          <li>
            <strong>Cookies persistants :</strong> restent stockés jusqu'à leur
            expiration ou leur suppression manuelle.
          </li>
        </ul>
      </section>

      {/* Vos droits */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">5. Vos droits</h2>
        <p>
          Conformément au RGPD, vous disposez d’un droit d’accès, de
          rectification et de suppression des données collectées via les
          cookies. Pour exercer vos droits, contactez-nous à l’adresse suivante
          : <strong>[Adresse e-mail de contact]</strong>.
        </p>
      </section>

      {/* Modifications */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">
          6. Modifications de la politique de cookies
        </h2>
        <p>
          Cette politique de cookies peut être mise à jour à tout moment. Nous
          vous recommandons de la consulter régulièrement pour rester informé
          des changements.
        </p>
      </section>

      {/* Contact */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold">7. Contact</h2>
        <p>
          Pour toute question relative à notre politique de cookies,
          contactez-nous à : <strong>[Adresse e-mail de contact]</strong>.
        </p>
      </section>
    </div>
  );
};
export default Cookies;
