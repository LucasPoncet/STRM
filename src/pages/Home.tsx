import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import {
  ArrowRight,
  Users,
  Building2,
  Factory,
  Shield,
  Zap,
  Award,
} from "lucide-react";

import HeroImage from "/images/DJI_0846.JPG";
import { partners } from "../data/partners";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={HeroImage}
            alt="Chantier électrique STRM"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-white">
            L&apos;Excellence Électrique
            <span className="block text-secondary">à Votre Service</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90 max-w-3xl mx-auto text-pretty">
            STRM accompagne vos projets électriques avec expertise, innovation
            et sécurité. Du logement au tertiaire, nous donnons vie à vos
            installations électriques les plus complexes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/80 text-white text-lg px-8 py-6"
            >
              <Link to="/activites">
                Découvrir nos activités
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 bg-transparent"
            >
              <Link to="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/70 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Key Numbers Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                50+
              </div>
              <div className="text-gray-600 font-medium">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                3
              </div>
              <div className="text-gray-600 font-medium">
                Années d&apos;expérience
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                40
              </div>
              <div className="text-gray-600 font-medium">Collaborateurs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                100%
              </div>
              <div className="text-gray-600 font-medium">
                Satisfaction client
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-balance">
                STRM, Votre Partenaire Électrique de Confiance
              </h2>
              <p className="text-lg text-gray-700 mb-6 text-pretty">
                Depuis plus de 3 ans, STRM s&apos;impose comme un acteur majeur
                des services électriques en France. Notre expertise couvre
                l&apos;ensemble des secteurs : résidentiel, tertiaire,
                industriel et maintenance.
              </p>
              <p className="text-lg text-gray-700 mb-8 text-pretty">
                Nous combinons savoir-faire traditionnel et technologies
                innovantes pour offrir des solutions électriques durables et
                performantes, toujours dans le respect des normes les plus
                strictes.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/80"
              >
                <Link to="/entreprise">
                  En savoir plus
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              {/* TODO: remplace src ci-dessous par ton asset */}
              <img
                src="" // ex: "/images/equipe-travail.jpg"
                alt="Équipe STRM au travail"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* They trusted us Section with a small text, and logos and names of partners (with a map items from a partners.ts file in data) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance">
              Ils Nous Font Confiance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Des partenaires de renom qui témoignent de notre expertise et de
              notre fiabilité
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner) => (
              <div key={partner.id} className="flex flex-col items-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-auto mb-2"
                />
                <span className="text-sm text-gray-600">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance">
              Nos Domaines d&apos;Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Des solutions électriques complètes pour tous vos projets, du
              résidentiel à l&apos;industriel
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card */}
            <div className="group rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 bg-white">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  Logements
                </h3>
                <p className="text-gray-600 text-pretty">
                  Installation électrique complète pour maisons individuelles,
                  appartements et résidences collectives.
                </p>
              </div>
            </div>

            {/* Card */}
            <div className="group rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 bg-white">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  Tertiaire
                </h3>
                <p className="text-gray-600 text-pretty">
                  Solutions électriques pour bureaux, commerces, établissements
                  publics et espaces professionnels.
                </p>
              </div>
            </div>

            {/* Card */}
            <div className="group rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 bg-white">
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Factory className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  Industrie
                </h3>
                <p className="text-gray-600 text-pretty">
                  Installations électriques industrielles adaptées aux lignes de
                  production, ateliers et infrastructures techniques. Nous
                  garantissons fiabilité, performance et conformité aux normes
                  les plus exigeantes.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-blue-600 text-primary hover:bg-blue-600 hover:text-white bg-transparent"
            >
              <Link to="/activites">
                Voir toutes nos activités
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Les principes qui guident notre action au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                Sécurité
              </h3>
              <p className="text-gray-600 text-pretty">
                La sécurité de nos équipes et de nos clients est notre priorité
                absolue dans chaque intervention.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Zap className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                Innovation
              </h3>
              <p className="text-gray-600 text-pretty">
                Nous intégrons les dernières technologies pour des solutions
                électriques performantes et durables.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                Excellence
              </h3>
              <p className="text-gray-600 text-pretty">
                Nous visons l&apos;excellence dans chaque projet, de la
                conception à la réalisation finale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/90 text-primary-foreground border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6 text-balance">
            Prêt à Démarrer Votre Projet ?
          </h2>
          <p className="text-xl mb-8 text-blue-100 text-pretty">
            Contactez nos experts pour une étude personnalisée de vos besoins
            électriques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-gray-100"
            >
              <Link to="/contact">
                Demander un devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link to="/rejoignez-nous">Rejoindre l&apos;équipe</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
