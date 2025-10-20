import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Lightbulb, TrendingUp, MapPin, Calendar } from "lucide-react"

export default function EntreprisePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Notre Entreprise</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Découvrez l'histoire, les valeurs et l'organisation qui font de STRM un leader des services électriques
            </p>
          </div>
        </div>
      </section>

      {/* Histoire Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Notre Histoire</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">1999 - Les Débuts</h3>
                    <p className="text-muted-foreground text-pretty">
                      Création de STRM par une équipe d'ingénieurs passionnés, avec pour ambition de révolutionner les
                      services électriques en France.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">2010 - Expansion</h3>
                    <p className="text-muted-foreground text-pretty">
                      Développement de nos activités vers le secteur tertiaire et industriel, avec l'ouverture de
                      nouvelles agences régionales.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Lightbulb className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">2020 - Innovation</h3>
                    <p className="text-muted-foreground text-pretty">
                      Intégration des technologies smart et des solutions énergétiques durables dans notre offre de
                      services.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Aujourd'hui</h3>
                    <p className="text-muted-foreground text-pretty">
                      Leader reconnu avec plus de 500 projets réalisés, 150 collaborateurs et une présence nationale
                      forte.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/strm-company-headquarters-modern-building.jpg"
                alt="Siège social STRM"
                className="rounded-lg shadow-card w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gouvernance Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Organisation & Gouvernance</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Une structure organisée autour de pôles d'expertise pour une efficacité maximale
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Direction Générale</h3>
                <p className="text-muted-foreground text-pretty">
                  Pilotage stratégique et vision d'entreprise pour guider notre développement et nos innovations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Pôle Technique</h3>
                <p className="text-muted-foreground text-pretty">
                  Expertise technique, R&D et veille technologique pour des solutions toujours plus performantes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Pôle Opérationnel</h3>
                <p className="text-muted-foreground text-pretty">
                  Gestion des chantiers, coordination des équipes et suivi qualité sur l'ensemble de nos projets.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Pôle Commercial</h3>
                <p className="text-muted-foreground text-pretty">
                  Développement commercial, relation client et accompagnement personnalisé de vos projets.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Pôle RH</h3>
                <p className="text-muted-foreground text-pretty">
                  Gestion des talents, formation continue et développement des compétences de nos équipes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Pôle Innovation</h3>
                <p className="text-muted-foreground text-pretty">
                  Recherche et développement de nouvelles solutions pour anticiper les besoins de demain.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Notre Mission</h2>
              <p className="text-lg text-muted-foreground mb-6 text-pretty">
                Accompagner nos clients dans la réalisation de leurs projets électriques en offrant des solutions
                innovantes, sûres et durables. Nous nous engageons à dépasser les attentes par notre expertise technique
                et notre service client d'exception.
              </p>
              <p className="text-lg text-muted-foreground text-pretty">
                Chaque projet est unique, c'est pourquoi nous adaptons nos solutions à vos besoins spécifiques, en
                respectant les délais, le budget et les normes de sécurité les plus strictes.
              </p>
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Notre Vision</h2>
              <p className="text-lg text-muted-foreground mb-6 text-pretty">
                Être le partenaire de référence des services électriques en France, reconnu pour notre excellence
                technique, notre innovation et notre engagement environnemental.
              </p>
              <p className="text-lg text-muted-foreground text-pretty">
                Nous aspirons à façonner l'avenir de l'électricité en intégrant les technologies smart, les énergies
                renouvelables et les solutions connectées dans tous nos projets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
