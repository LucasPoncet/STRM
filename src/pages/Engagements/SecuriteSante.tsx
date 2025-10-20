import React from "react";
import { Link } from "react-router-dom";

const SecuriteSante: React.FC = () => {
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
                  "url('/images/Engagements/premium_photo-1678766819199-5660bab7085b.avif')",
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
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
            Sécurité & Santé chez STRM
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white">
            Un environnement de travail sûr pour nos équipes et nos clients.
          </p>
        </div>
      </section>

      {/* Présentation de la politique */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">
          Notre Engagement Sécurité & Santé
        </h2>
        <p className="mt-4 text-lg max-w-3xl mx-auto">
          Nous plaçons la sécurité et la santé de nos collaborateurs et
          partenaires au cœur de nos préoccupations. Conscients des risques liés
          à notre métier, nous mettons en place des actions préventives et des
          formations régulières afin de garantir un environnement de travail sûr
          pour tous.
        </p>
      </section>

      {/* Engagements Sécurité & Santé */}
      <section className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Prévention des risques professionnels */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg overflow-hidden p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Prévention des Risques Professionnels
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Respect strict des normes et réglementations en matière de
                sécurité électrique et travaux en hauteur
              </li>
              <li>
                Évaluation continue des risques et mise en place de mesures
                préventives adaptées
              </li>
              <li>
                Utilisation d’équipements de protection individuelle (EPI) de
                haute qualité
              </li>
            </ul>
          </div>

          {/* Formation et sensibilisation */}
          <div className="bg-[#1E3A8A] text-white rounded-lg shadow-lg overflow-hidden p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Formation & Sensibilisation des Équipes
            </h3>
            <ul className="list-disc list-inside space-y-2 text-base">
              <li>
                Sessions de formation régulières sur les bonnes pratiques et
                l’utilisation des équipements
              </li>
              <li>
                Sensibilisation aux gestes de premiers secours et aux procédures
                d’urgence
              </li>
              <li>
                Culture de la sécurité renforcée par des audits internes et des
                retours d’expérience
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-lg text-center max-w-4xl mx-auto">
          Grâce à ces engagements, STRM assure des prestations fiables tout en
          garantissant la protection et le bien-être de ses équipes.
        </p>
      </section>

      {/* Contact rapide */}
      <section className="bg-[#1E3A8A] py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Une question sur notre engagement Sécurité & Santé ?
        </h2>
        <p className="mt-4 text-lg">
          Nous sommes à votre écoute pour vous accompagner en toute sécurité.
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

export default SecuriteSante;
