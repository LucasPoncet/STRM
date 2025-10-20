import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Scale, Heart, Shield, Recycle, Users, Award, CheckCircle, Target, Globe } from "lucide-react"

const commitments = [
  {
    icon: Leaf,
    title: "Engagement Environnemental",
    description:
      "Nous nous engageons pour un avenir durable en intégrant les meilleures pratiques écologiques dans tous nos projets.",
    color: "text-green-600",
    bgColor: "bg-green-50",
    initiatives: [
      "Solutions énergétiques renouvelables",
      "Réduction de l'empreinte carbone",
      "Recyclage des matériaux électriques",
      "Optimisation énergétique des installations",
    ],
    certifications: ["ISO 14001", "HQE", "BREEAM"],
  },
  {
    icon: Scale,
    title: "Éthique & Transparence",
    description:
      "Notre démarche éthique guide chacune de nos actions, garantissant transparence et intégrité dans nos relations.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    initiatives: [
      "Code de conduite strict",
      "Transparence des processus",
      "Lutte contre la corruption",
      "Relations équitables avec les partenaires",
    ],
    certifications: ["Charte Éthique", "ISO 37001"],
  },
  {
    icon: Heart,
    title: "Responsabilité Sociale",
    description:
      "Nous contribuons activement au développement social et économique des territoires où nous intervenons.",
    color: "text-red-600",
    bgColor: "bg-red-50",
    initiatives: ["Insertion professionnelle", "Formation des jeunes", "Partenariats locaux", "Mécénat et solidarité"],
    certifications: ["Label RSE", "Engagé RSE"],
  },
  {
    icon: Shield,
    title: "Santé & Sécurité",
    description: "La sécurité de nos équipes et de nos clients est notre priorité absolue sur tous nos chantiers.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    initiatives: [
      "Formation sécurité continue",
      "Équipements de protection",
      "Protocoles de sécurité stricts",
      "Prévention des risques",
    ],
    certifications: ["MASE", "CACES", "Qualibat"],
  },
]

const sustainabilityStats = [
  { value: "85%", label: "Réduction CO2", description: "depuis 2020" },
  { value: "100%", label: "Énergies vertes", description: "dans nos bureaux" },
  { value: "95%", label: "Déchets recyclés", description: "sur nos chantiers" },
  { value: "50+", label: "Partenaires locaux", description: "dans toute la France" },
]

export default function EngagementsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Nos Engagements</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Des valeurs fortes qui guident notre action quotidienne pour un avenir durable et responsable
            </p>
          </div>
        </div>
      </section>

      {/* Main Commitments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-20">
            {commitments.map((commitment, index) => (
              <div
                key={commitment.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-16 h-16 ${commitment.bgColor} rounded-full flex items-center justify-center mr-6`}
                    >
                      <commitment.icon className={`h-8 w-8 ${commitment.color}`} />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground text-balance">{commitment.title}</h2>
                  </div>

                  <p className="text-lg text-muted-foreground mb-8 text-pretty">{commitment.description}</p>

                  <div className="space-y-4 mb-8">
                    <h3 className="text-xl font-semibold text-foreground">Nos initiatives :</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {commitment.initiatives.map((initiative) => (
                        <div key={initiative} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                          <span className="text-muted-foreground">{initiative}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Certifications :</h3>
                    <div className="flex flex-wrap gap-2">
                      {commitment.certifications.map((cert) => (
                        <Badge key={cert} variant="secondary" className="text-sm">
                          <Award className="h-3 w-3 mr-1" />
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <Card className="border-0 shadow-card overflow-hidden">
                    <div className={`h-4 ${commitment.bgColor}`} />
                    <CardContent className="p-8">
                      <div className="text-center">
                        <commitment.icon className={`h-16 w-16 ${commitment.color} mx-auto mb-6`} />
                        <h3 className="text-2xl font-bold text-foreground mb-4">{commitment.title}</h3>
                        <div className="space-y-4">
                          {commitment.initiatives.slice(0, 2).map((initiative, idx) => (
                            <div key={idx} className="flex items-center justify-center">
                              <Target className="h-4 w-4 text-primary mr-2" />
                              <span className="text-sm text-muted-foreground">{initiative}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Stats */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Nos Résultats</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Des chiffres qui témoignent de notre engagement concret pour un avenir durable
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sustainabilityStats.map((stat) => (
              <Card key={stat.label} className="border-0 shadow-soft text-center">
                <CardContent className="p-8">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-lg font-semibold text-foreground mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Global Impact */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Impact Global</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Nos engagements s'inscrivent dans une démarche globale de développement durable, contribuant aux Objectifs
              de Développement Durable (ODD) des Nations Unies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Recycle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Économie Circulaire</h3>
                <p className="text-muted-foreground text-pretty">
                  Réutilisation et recyclage des matériaux pour réduire notre impact environnemental
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Inclusion Sociale</h3>
                <p className="text-muted-foreground text-pretty">
                  Promotion de la diversité et de l'égalité des chances dans tous nos projets
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Innovation Durable</h3>
                <p className="text-muted-foreground text-pretty">
                  Développement de solutions innovantes pour les défis énergétiques de demain
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
