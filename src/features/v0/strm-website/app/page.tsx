import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router-dom";
import { ArrowRight, Users, Building2, Wrench, Shield, Zap, Award } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DJI_0846.JPG-1iP87ATpN9RYdEqPMyN6mu6ycX2fN8.jpeg"
            alt="Chantier électrique STRM"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
          <div className="mb-8">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design%20sans%20titre-GAhNK8Y2W7uvtiSnLPV6tFz9au7dHT.png"
              alt="STRM Électricité"
              className="h-32 md:h-40 mx-auto mb-6"
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-white">
            L'Excellence Électrique
            <span className="block text-blue-300">à Votre Service</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90 max-w-3xl mx-auto text-pretty">
            STRM accompagne vos projets électriques avec expertise, innovation et sécurité. Du logement au tertiaire,
            nous donnons vie à vos installations électriques les plus complexes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6">
              <Link href="/activites">
                Découvrir nos activités
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-900 text-lg px-8 py-6 bg-transparent"
            >
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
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
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">25</div>
              <div className="text-gray-600 font-medium">Années d'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">150</div>
              <div className="text-gray-600 font-medium">Collaborateurs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Satisfaction client</div>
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
                Depuis plus de 25 ans, STRM s'impose comme un acteur majeur des services électriques en France. Notre
                expertise couvre l'ensemble des secteurs : résidentiel, tertiaire, industriel et maintenance.
              </p>
              <p className="text-lg text-gray-700 mb-8 text-pretty">
                Nous combinons savoir-faire traditionnel et technologies innovantes pour offrir des solutions
                électriques durables et performantes, toujours dans le respect des normes les plus strictes.
              </p>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/entreprise">
                  En savoir plus
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="/professional-electrical-team-working-on-modern-bui.jpg"
                alt="Équipe STRM au travail"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Nos Domaines d'Expertise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Des solutions électriques complètes pour tous vos projets, du résidentiel à l'industriel
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Building2 className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Logements</h3>
                <p className="text-gray-600 text-pretty">
                  Installation électrique complète pour maisons individuelles, appartements et résidences collectives.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Tertiaire</h3>
                <p className="text-gray-600 text-pretty">
                  Solutions électriques pour bureaux, commerces, établissements publics et espaces professionnels.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                  <Wrench className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Maintenance</h3>
                <p className="text-gray-600 text-pretty">
                  Services de maintenance préventive et curative pour assurer la pérennité de vos installations.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
            >
              <Link href="/activites">
                Voir toutes nos activités
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Nos Valeurs</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Les principes qui guident notre action au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Shield className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-600">Sécurité</h3>
              <p className="text-gray-600 text-pretty">
                La sécurité de nos équipes et de nos clients est notre priorité absolue dans chaque intervention.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Zap className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-600">Innovation</h3>
              <p className="text-gray-600 text-pretty">
                Nous intégrons les dernières technologies pour des solutions électriques performantes et durables.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-600">Excellence</h3>
              <p className="text-gray-600 text-pretty">
                Nous visons l'excellence dans chaque projet, de la conception à la réalisation finale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6 text-balance">Prêt à Démarrer Votre Projet ?</h2>
          <p className="text-xl mb-8 text-blue-100 text-pretty">
            Contactez nos experts pour une étude personnalisée de vos besoins électriques
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              <Link href="/contact">
                Demander un devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              <Link href="/emploi">Rejoindre l'équipe</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
