import React from "react";
import { Link } from "react-router-dom";

const Environnement: React.FC = () => {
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
                  "url('/images/Engagements/1401.jpg')",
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
          <div className="relative z-10 max-w-3xl mx-auto text-white tracking-wide">
            <h1 className="text-4xl md:text-5xl font-bold">
              STRM & l'Engagement Environnemental
            </h1>
            <p className="mt-4 text-lg md:text-xl">
            Construire un avenir plus vert avec des solutions électriques
            durables.
          </p>
        </div>
      </div>
      </section>

      {/* Présentation */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Notre Engagement Environnemental</h2>
        <p className="mt-4 text-lg max-w-3xl mx-auto">
          Nous sommes pleinement conscients de notre responsabilité
          environnementale et nous nous engageons à réduire notre empreinte
          carbone tout en optimisant l’utilisation des ressources. Nous
          intégrons des pratiques durables dans toutes nos activités afin de
          contribuer à un avenir plus respectueux de la planète.
        </p>
      </section>

      {/* Engagements Environnementaux */}
      <section className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Réduction de l’empreinte carbone */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Réduction de l’Empreinte Carbone
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Optimisation des déplacements : véhicules électriques ou à
                faible émission, planification efficace des interventions
              </li>
              <li>
                Réduction de la consommation énergétique : adoption
                d’équipements basse consommation et optimisation des
                installations
              </li>
              <li>
                Utilisation d’énergies renouvelables : promotion et installation
                de solutions solaires, éoliennes et alternatives durables
              </li>
            </ul>
          </div>

          {/* Optimisation des ressources */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Optimisation des Ressources
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Tri, recyclage et réduction des déchets issus des chantiers et
                bureaux
              </li>
              <li>
                Choix de matériaux durables et éco-conçus, respectueux de
                l’environnement
              </li>
              <li>
                Sensibilisation des équipes et des clients aux bonnes pratiques
                d’économie d’énergie et de recyclage
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-lg text-center max-w-4xl mx-auto">
          Grâce à ces initiatives, STRM s’engage activement pour un avenir plus
          vert, en intégrant des solutions innovantes et responsables dans ses
          prestations.
        </p>
      </section>

      {/* Appel à action */}
      <section className="bg-[#1E3A8A] py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Vous souhaitez en savoir plus ?</h2>
        <p className="mt-4 text-lg">
          Nous sommes à votre disposition pour vous accompagner dans des projets
          écoresponsables.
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

export default Environnement;
