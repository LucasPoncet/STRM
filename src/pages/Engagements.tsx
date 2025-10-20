import React from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Users,
  Shield,
  HardHat,
  Recycle,
  Globe,
  Scale,
  Award,
} from "lucide-react";

const Engagements: React.FC = () => {
  return (
    <div className="text-foreground bg-background">
      {/* Section Héro */}
      <section className="relative w-full h-[70vh] flex items-center justify-center text-center overflow-hidden ">
        <div
          className="absolute inset-0 transform scale-110 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/Engagements/insung-yoon-lTpQBPqMJLI-unsplash.jpg')",
            filter: "brightness(0.7)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.2))",
          }}
        />
        <div
          className="absolute z-10 max-w-3xl mx-auto px-8 py-6 rounded-2xl shadow-lg"
          style={{
            background: "rgba(var(--color-background),0.5)",
            backdropFilter: "blur(6px)",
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

      {/* --- Section RSE Premium --- */}
      <section className="py-24 bg-color-primary/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-6 lg:px-12">
          {/* Colonne gauche : visuel immersif */}
          <div className="relative h-[70vh] rounded-3xl overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 transition-transform duration-500 hover:scale-105"
              style={{
                backgroundImage:
                  "url('/images/Engagements/assets-task_01k0dpxs6ffm0s1rck9bxzfp34-1752806984_img_0.webp')",
                filter: "brightness(0.65)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full text-left px-10 pb-10">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                STRM & la Responsabilité Sociétale des Entreprises
              </h1>
              <p className="mt-3 text-lg text-gray-100">
                Un engagement fort pour une électricité responsable et durable.
              </p>
            </div>
          </div>

          {/* Colonne droite : contenu textuel */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Notre Politique RSE
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Nous considérons la Responsabilité Sociétale des Entreprises
                (RSE) comme un levier essentiel pour un développement durable et
                éthique. Notre mission : allier performance, respect de
                l’environnement et impact social positif à travers des actions
                concrètes.
              </p>
            </div>

            {/* Deux cartes modernes */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Écologie */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Leaf className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Engagement Écologique
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Utilisation de matériaux éco-responsables et solutions à
                    faible impact environnemental.
                  </li>
                  <li>
                    Réduction de la consommation énergétique et des déchets sur
                    nos chantiers.
                  </li>
                  <li>
                    Promotion des énergies renouvelables et de l’efficacité
                    énergétique.
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Users className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Impact Social Positif
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Formation et sensibilisation aux pratiques environnementales
                    et sécuritaires.
                  </li>
                  <li>
                    Inclusion, diversité et égalité des chances dans nos
                    équipes.
                  </li>
                  <li>
                    Soutien aux associations locales et projets solidaires.
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-blue-600 pl-4 mt-4 italic">
              À travers ces initiatives, STRM affirme sa volonté d’être un
              acteur responsable, tourné vers un avenir durable, humain et
              innovant.
            </p>
          </div>
        </div>
      </section>
      {/* --- Section Sécurité & Santé Premium --- */}
      <section className="py-24 bg-color-secondary/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-6 lg:px-12">
          {/* Colonne gauche : contenu textuel */}
          <div className="space-y-8 order-2 lg:order-1">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Sécurité & Santé chez STRM
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                La sécurité et la santé de nos collaborateurs, partenaires et
                clients constituent notre priorité absolue. Chaque jour, nous
                nous engageons à créer un environnement de travail sûr, à
                prévenir les risques et à promouvoir une culture de la sécurité
                durable.
              </p>
            </div>

            {/* Deux cartes élégantes */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Prévention des risques */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Prévention des Risques
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Respect rigoureux des normes de sécurité électrique et des
                    travaux en hauteur.
                  </li>
                  <li>
                    Évaluation continue des risques et mise en œuvre de plans de
                    prévention adaptés.
                  </li>
                  <li>
                    Utilisation d’équipements de protection individuelle (EPI)
                    de haute qualité.
                  </li>
                </ul>
              </div>

              {/* Formation & Sensibilisation */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <HardHat className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Formation & Sensibilisation
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Formations régulières aux bonnes pratiques et à
                    l’utilisation des équipements.
                  </li>
                  <li>
                    Sensibilisation aux gestes de premiers secours et procédures
                    d’urgence.
                  </li>
                  <li>
                    Culture sécurité renforcée par audits internes et retours
                    d’expérience.
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-blue-600 pl-4 mt-4 italic">
              Grâce à ces engagements, STRM garantit la fiabilité de ses
              prestations tout en assurant la protection et le bien-être de ses
              équipes.
            </p>
          </div>

          {/* Colonne droite : image immersive */}
          <div className="relative h-[70vh] rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2">
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 transition-transform duration-500 hover:scale-105"
              style={{
                backgroundImage:
                  "url('/images/Engagements/premium_photo-1678766819199-5660bab7085b.avif')",
                filter: "brightness(0.65)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full text-left px-10 pb-10">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                Sécurité & Santé : une exigence au quotidien
              </h1>
              <p className="mt-3 text-lg text-gray-100">
                Anticiper, protéger, former : les trois piliers de notre culture
                sécurité.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* --- Section Environnement – image à gauche, texte à droite --- */}
      <section className="py-24 bg-color-accent/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-6 lg:px-12">
          {/* Colonne gauche : image immersive */}
          <div className="relative h-[70vh] rounded-3xl overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 transition-transform duration-500 hover:scale-105"
              style={{
                backgroundImage: "url('/images/Engagements/1401.jpg')",
                filter: "brightness(0.65)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full text-left px-10 pb-10">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                STRM & l’Engagement Environnemental
              </h1>
              <p className="mt-3 text-lg text-gray-100">
                Construire un avenir plus vert avec des solutions électriques
                durables.
              </p>
            </div>
          </div>

          {/* Colonne droite : contenu textuel */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Notre Politique RSE
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Conscients de notre rôle dans la transition énergétique, nous
                intégrons la durabilité au cœur de nos activités. Nos actions
                visent à réduire notre empreinte carbone, préserver les
                ressources naturelles et promouvoir un modèle énergétique
                responsable.
              </p>
            </div>

            {/* Deux cartes élégantes */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Réduction de l’empreinte carbone */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Recycle className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Réduction de l’Empreinte Carbone
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Déplacements optimisés : véhicules électriques,
                    planification intelligente des interventions.
                  </li>
                  <li>
                    Adoption d’équipements basse consommation et optimisation
                    énergétique des installations.
                  </li>
                  <li>
                    Promotion des énergies renouvelables (solaire, éolien,
                    etc.).
                  </li>
                </ul>
              </div>

              {/* Optimisation des ressources */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Globe className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Optimisation des Ressources
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Tri, recyclage et réduction des déchets sur chantiers et
                    dans les bureaux.
                  </li>
                  <li>
                    Choix de matériaux durables et éco-conçus, respectueux de la
                    planète.
                  </li>
                  <li>
                    Sensibilisation des équipes et clients à la sobriété
                    énergétique.
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-green-600 pl-4 mt-4 italic">
              Grâce à ces initiatives, STRM contribue activement à la transition
              écologique, en intégrant des solutions innovantes et responsables
              dans chaque projet.
            </p>
          </div>
        </div>
      </section>
      {/* --- Section Éthique – texte à gauche, image à droite --- */}
      <section className="py-24 bg-color-muted/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center px-6 lg:px-12">
          {/* Colonne gauche : contenu textuel */}
          <div className="space-y-8 order-1">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Notre Engagement Éthique
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Chez STRM, l'éthique, la transparence et la conformité
              réglementaire forment le socle de nos valeurs. Nous nous engageons
              à agir avec intégrité, à garantir des pratiques responsables et à
              instaurer des relations de confiance avec nos clients, partenaires
              et collaborateurs.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Transparence & Intégrité */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Scale className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Transparence & Intégrité
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Communication claire sur nos services, tarifs et
                    engagements.
                  </li>
                  <li>Respect des délais et des engagements contractuels.</li>
                  <li>
                    Éthique des affaires : lutte contre la corruption,
                    prévention des conflits d’intérêts.
                  </li>
                </ul>
              </div>

              {/* Conformité aux règlements */}
              <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Conformité & Réglementation
                  </h3>
                </div>
                <ul className="text-gray-600 space-y-2 text-base leading-relaxed">
                  <li>
                    Respect strict des normes de sécurité électrique et
                    environnementales.
                  </li>
                  <li>
                    Mise en conformité systématique de nos installations aux
                    exigences légales.
                  </li>
                  <li>
                    Formation continue de nos équipes pour une veille
                    réglementaire permanente.
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-blue-600 pl-4 mt-4 italic">
              En combinant compétence, rigueur et innovation, STRM garantit des
              prestations de haute qualité, en toute conformité et dans le
              respect de ses valeurs.
            </p>
          </div>

          {/* Colonne droite : image immersive */}
          <div className="relative h-[70vh] rounded-3xl overflow-hidden shadow-2xl order-2">
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 transition-transform duration-500 hover:scale-105"
              style={{
                backgroundImage:
                  "url('/images/Engagements/pexels-pavel-danilyuk-8112201.jpg')",
                filter: "brightness(0.65)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="relative z-10 flex flex-col justify-end h-full text-left px-10 pb-10">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                Éthique : notre fondation
              </h1>
              <p className="mt-3 text-lg text-gray-100">
                Intégrité, responsabilité, excellence.
              </p>
            </div>
          </div>
        </div>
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
