import React from "react";

const ChiffresImplantations: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-[#172554]">
      <h1 className="text-4xl font-bold text-center">
        Chiffres & Implantations
      </h1>

      <p className="mt-6 text-lg text-center max-w-4xl mx-auto">
        Depuis sa création, STRM s’est imposée comme un acteur incontournable du
        secteur électrique. Grâce à notre expertise et à notre engagement, nous
        avons su développer une présence solide sur le territoire.
      </p>

      <h2 className="text-2xl font-bold text-center mt-12">
        Nos Chiffres Clés
      </h2>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 text-center">
        {[
          {
            chiffre: "20 ans",
            texte: "d’expérience dans le domaine de l’électricité",
          },
          {
            chiffre: "2 antennes",
            texte: "réparties sur le territoire (Chablais et Pays de Gex)",
          },
          {
            chiffre: "20 collaborateurs",
            texte: "qualifiés et passionnés",
          },
          {
            chiffre: "20 chantiers",
            texte: "réalisés chaque année",
          },
          {
            chiffre: "100%",
            texte:
              "de clients satisfaits, du particulier aux grandes entreprises",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="p-6 bg-[#1E3A8A] text-white rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            <h2 className="text-3xl font-bold">{item.chiffre}</h2>
            <p className="mt-2 text-lg">{item.texte}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-center mt-16">
        Nos Implantations
      </h2>
      <div className="mt-6 max-w-3xl mx-auto text-center space-y-4 text-lg">
        <p>
          Nous sommes présents sur plusieurs régions afin de répondre
          efficacement aux besoins de nos clients :
        </p>
        <p>Annecy – Siège social et centre de formation</p>
        <p>Annecy – Bureau d’études spécialisé en énergies renouvelables</p>
        <p className="mt-6">
          Grâce à notre maillage territorial, nous garantissons proximité,
          réactivité et expertise locale pour tous vos projets électriques.
        </p>
      </div>
    </div>
  );
};

export default ChiffresImplantations;
