import React from "react";
import { Link } from "react-router-dom";

const RSE: React.FC = () => {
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
                  "url('/images/Engagements/assets-task_01k0dpxs6ffm0s1rck9bxzfp34-1752806984_img_0.webp')",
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
        <div className="relative z-10 max-w-3xl mx-auto text-white ">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            STRM & la Responsabilité Sociétale des Entreprises
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Un engagement fort pour une électricité responsable et durable.
          </p>
        </div>
      </div>
      </section>

      {/* Présentation de la RSE */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Notre Politique RSE</h2>
        <p className="mt-4 text-lg max-w-3xl mx-auto">
          Nous considérons la Responsabilité Sociétale des Entreprises (RSE)
          comme un levier essentiel pour un développement durable et éthique.
          Nous nous engageons à adopter des pratiques respectueuses de
          l’environnement et à contribuer positivement à la société à travers
          des initiatives concrètes.
        </p>
      </section>

      {/* Engagements RSE détaillés */}
      <section className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Engagement Écologique */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg overflow-hidden p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Un Engagement Écologique Fort
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Utilisation de matériaux éco-responsables et de solutions à
                faible impact environnemental
              </li>
              <li>
                Optimisation de notre consommation énergétique et réduction des
                déchets sur nos chantiers
              </li>
              <li>
                Promotion des énergies renouvelables et des solutions
                d’efficacité énergétique pour nos clients
              </li>
            </ul>
          </div>

          {/* Impact Social Positif */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg overflow-hidden p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Un Impact Social Positif
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Formation et sensibilisation de nos employés aux bonnes
                pratiques environnementales et sécuritaires
              </li>
              <li>
                Politique d’inclusion et d’égalité des chances, favorisant la
                diversité et l’égalité professionnelle
              </li>
              <li>
                Soutien aux associations locales et participation à des actions
                solidaires (électrification de bâtiments publics, partenariats
                avec des écoles professionnelles, etc.)
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-lg text-center max-w-4xl mx-auto">
          À travers ces initiatives, STRM affirme sa volonté d’être un acteur
          responsable, engagé pour un avenir plus durable et solidaire.
        </p>
      </section>

      {/* Contact rapide */}
      <section className="bg-[#1E3A8A] py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Ensemble, construisons un avenir durable
        </h2>
        <p className="mt-4 text-lg">
          Vous souhaitez en savoir plus sur notre engagement RSE ?
          Contactez-nous.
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

export default RSE;
