import React from "react";
import { Link } from "react-router-dom";

const Ethique: React.FC = () => {
  return (
    <div className="text-[#172554] bg-white">
      {/* Section Héro */}
      <section
        className="relative w-full h-[70vh] flex items-center justify-center text-center overflow-hidden"
      >
        <div
          className="absolute inset-0 transform scale-110 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/Engagements/pexels-pavel-danilyuk-8112201.jpg')",
            filter: "brightness(0.7)"
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.2))"
          }}
        />

        <div
            className="absolute z-10 max-w-3xl mx-auto px-8 py-6 rounded-2xl shadow-lg"
            style={{
              background: "rgba(64,64,64,0.5)",
              backdropFilter: "blur(6px)"
            }}
          >

          <div className="relative z-10 max-w-3xl mx-auto text-white">
            <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
              STRM & l'Engagement Environnemental
            </h1>
            <p className="mt-4 text-lg md:text-xl">
            Construire un avenir plus vert avec des solutions électriques
            durables.
          </p>
        </div>
      </div>
      </section>

      {/* Présentation de l'engagement éthique */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Notre Engagement Éthique</h2>
        <p className="mt-4 text-lg max-w-3xl mx-auto">
          Nous plaçons l’éthique, la transparence et la conformité réglementaire
          au cœur de nos valeurs. Nous veillons à adopter des pratiques
          responsables et à respecter les normes en vigueur pour garantir la
          confiance de nos clients, partenaires et collaborateurs.
        </p>
      </section>

      {/* Engagements éthiques */}
      <section className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Transparence et Intégrité */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Transparence & Intégrité
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Communication transparente avec nos clients sur nos services,
                nos tarifs et nos engagements
              </li>
              <li>
                Respect des délais et des engagements contractuels pour assurer
                des prestations fiables
              </li>
              <li>
                Éthique des affaires : lutte contre la corruption, prévention
                des conflits d’intérêts et respect des bonnes pratiques
                commerciales
              </li>
            </ul>
          </div>

          {/* Conformité aux réglementations */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Conformité aux Réglementations
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Respect des réglementations de sécurité électrique et des normes
                environnementales
              </li>
              <li>
                Mise en conformité systématique de nos installations avec les
                dernières exigences légales
              </li>
              <li>
                Formation continue de nos équipes pour assurer une veille
                réglementaire et une mise à jour des compétences
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-lg text-center max-w-4xl mx-auto">
          Grâce à ces engagements, STRM assure des prestations de haute qualité,
          en toute conformité et dans le respect des principes éthiques.
        </p>
      </section>

      {/* Appel à action */}
      <section className="bg-[#1E3A8A] py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Vous souhaitez en savoir plus ?</h2>
        <p className="mt-4 text-lg">
          Nous sommes à votre disposition pour vous accompagner dans des projets
          éthiques et responsables.
        </p>
        <Link
          to="/contact"
          className="mt-6 inline-block bg-white text-[#172554] px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300"
        >
          Contactez-nous
        </Link>
      </section>
    </div>
  );
};

export default Ethique;
