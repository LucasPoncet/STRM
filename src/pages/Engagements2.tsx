import React from "react";
import { Link } from "react-router-dom";

const Engagements: React.FC = () => {
  return (
    <div className="text-foreground bg-background" id="top" style={{ scrollBehavior: "smooth" }}>
      {/* Section Héro */}
      <section
        className="relative w-full h-[70vh] flex items-center justify-center text-center overflow-hidden "
      >
        <div
          className="absolute inset-0 transform scale-110 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/Engagements/insung-yoon-lTpQBPqMJLI-unsplash.jpg')",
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
          <div className="relative z-10 max-w-3xl mx-auto text-primary-foreground ">
            <h1 className="text-4xl md:text-5xl font-bold tracking-wide drop-shadow-lg">
              Nos Engagements chez STRM
            </h1>
            <p className="mt-4 text-lg md:text-xl leading-relaxed drop-shadow">
              Sécurité, qualité et environnement : des valeurs au cœur de notre
              métier.
            </p>
          </div>
        </div>
      </section>

      {/* Présentation des engagements */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-foreground">Notre Engagement</h2>
        <p className="mt-4 text-lg max-w-3xl mx-auto">
          Chez STRM, nous nous engageons à offrir des installations électriques
          sûres, respectueuses des normes et adaptées aux besoins de nos
          clients. Nos engagements s’articulent autour de quatre piliers
          fondamentaux.
        </p>
      </section>

      {/* Nos Engagements en 4 Cartes */}
      <section className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            {
              id: "rse",
              title: "Responsabilité Sociétale",
              image: "images/Engagements/assets-task_01k0dpxs6ffm0s1rck9bxzfp34-1752806984_img_0.webp",
              description:
                "STRM s'engage à intégrer des pratiques responsables dans ses projets électriques.",
            },
            {
              id: "securite-sante",
              title: "Sécurité & Santé",
              image: "images/Engagements/premium_photo-1678766819199-5660bab7085b.avif",
              description:
                "La sécurité de nos équipes et de nos clients est notre priorité absolue.",
            },
            {
              id: "environnement",
              title: "Environnement",
              image: "/images/Engagements/1401.jpg",
              description:
                "Nous adoptons des pratiques éco-responsables pour limiter notre impact écologique.",
            },
            {
              id: "ethique",
              title: "Éthique",
              image: "images/Engagements/pexels-pavel-danilyuk-8112201.jpg",
              description:
                "STRM applique un code d’éthique strict et veille à la transparence de ses opérations.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-primary text-primary-foreground rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                <a
                  href={`#${item.id}`}
                  className="mt-4 inline-block text-primary-foreground underline hover:text-gray-200"
                >
                  En savoir plus →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== RSE ===== */}
      <section id="rse" className="scroll-mt-24">
        <section className="relative w-full h-[70vh] flex items-center justify-center text-center overflow-hidden">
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

        <section className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
      </section>

      {/* ===== Sécurité & Santé ===== */}
      <section id="securite-sante" className="scroll-mt-24">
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

        <section className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
      </section>

      {/* ===== Environnement ===== */}
      <section id="environnement" className="scroll-mt-24">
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

        <section className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
      </section>

      {/* ===== Éthique ===== */}
      <section id="ethique" className="scroll-mt-24">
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
                Engagement Éthique
              </h1>
              <p className="mt-4 text-lg md:text-xl">
                Transparence, conformité et responsabilité.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">Notre Engagement Éthique</h2>
          <p className="mt-4 text-lg max-w-3xl mx-auto">
            Nous plaçons l’éthique, la transparence et la conformité réglementaire
            au cœur de nos valeurs. Nous veillons à adopter des pratiques
            responsables et à respecter les normes en vigueur pour garantir la
            confiance de nos clients, partenaires et collaborateurs.
          </p>
        </section>

        <section className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
      </section>

      {/* Contact rapide */}
      <section className="bg-primary/90 py-20 text-center text-primary-foreground border-b border-white/10">
        <h2 className="text-3xl font-bold">Vous souhaitez en savoir plus ?</h2>
        <p className="mt-4 text-lg">
          Nous sommes à votre écoute pour discuter de vos besoins électriques.
        </p>
        <Link
          to="/contact"
          className="mt-6 inline-block bg-background text-foreground px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300"
        >
          Contactez-nous
        </Link>
      </section>
    </div>
  );
};

export default Engagements;
