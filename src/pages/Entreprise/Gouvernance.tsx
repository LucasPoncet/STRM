import React from "react";

const Gouvernance: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-[#172554]">
      <h1 className="text-4xl font-bold text-center">Gouvernance</h1>

      <div className="mt-8 bg-gray-100 rounded-xl shadow-md p-8 max-w-5xl mx-auto">
        <p className="text-lg text-center">
          STRM garantit une gestion transparente et éthique de ses activités.
        </p>

        <p className="mt-6 text-lg text-center">
          Nous avons structuré notre organisation afin d’assurer efficacité,
          innovation et excellence opérationnelle. Notre gouvernance repose sur
          une équipe dirigeante expérimentée et des pôles d’expertise dédiés
          pour garantir des prestations de qualité à nos clients.
        </p>

        <h2 className="text-2xl font-bold mt-10 text-center">
          Une Direction Visionnaire
        </h2>
        <div className="mt-6 text-lg text-center">
          <p>
            Notre comité de direction allie expérience et expertise sectorielle
            :
          </p>

          <div className="mt-4 p-4 bg-white rounded-lg shadow-inner max-w-xl mx-auto">
            <p className="font-semibold">
              Sébastien RODRIGUEZ et Thomas MORICEAU, Directeurs
            </p>
            <ul className="list-disc list-inside mt-2 text-left">
              <li>Vision stratégique et développement</li>
              <li>Supervision des projets et innovations</li>
              <li>Relation client et développement des affaires</li>
            </ul>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-16 text-center">
        Nos Pôles d’Expertise
      </h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 text-center ">
        {[
          {
            titre: "Bureau d’Études",
            texte:
              "Conception et dimensionnement des installations électriques",
          },
          {
            titre: "Pôle Travaux & Maintenance",
            texte:
              "Gestion des chantiers, installation et entretien des équipements",
          },
          {
            titre: "Pôle Énergies Renouvelables",
            texte:
              "Développement et mise en œuvre de solutions durables (solaire, bornes de recharge, etc.)",
          },
          {
            titre: "Pôle Sécurité & Qualité",
            texte:
              "Application des normes, prévention des risques et formations internes",
          },
          {
            titre: "Pôle Commercial & Relation Client",
            texte: "Conseil, suivi des projets et accompagnement des clients",
          },
        ].map((pole, index) => (
          <div
            key={index}
            className="p-6 bg-[#1E3A8A] text-white rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            <h3 className="text-xl font-semibold">{pole.titre}</h3>
            <p className="mt-2 text-base">{pole.texte}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 text-lg text-center max-w-4xl mx-auto">
        Grâce à cette organisation rigoureuse et à l’engagement de nos équipes,
        STRM garantit des solutions performantes, sécurisées et adaptées aux
        défis d’aujourd’hui et de demain.
      </p>
    </div>
  );
};

export default Gouvernance;
