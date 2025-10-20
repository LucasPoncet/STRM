import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Building2,
  Factory,
  Home,
  ShoppingCart,
  Hospital,
  GraduationCap,
  ArrowRight,
  Zap,
  Shield,
  Cog,
} from "lucide-react"

const activities = [
  {
    icon: Home,
    title: "Logements Résidentiels",
    description:
      "Installation électrique complète pour maisons individuelles, appartements et résidences collectives. De la conception à la mise en service.",
    features: ["Installation neuve", "Rénovation électrique", "Mise aux normes", "Domotique résidentielle"],
    image: "/residential-electrical-installation-modern-home.jpg",
  },
  {
    icon: Building2,
    title: "Bâtiments Tertiaires",
    description:
      "Solutions électriques pour bureaux, commerces et établissements recevant du public. Expertise en éclairage et systèmes de sécurité.",
    features: ["Bureaux d'entreprise", "Centres commerciaux", "Hôtels & restaurants", "Éclairage architectural"],
    image: "/modern-office-building-electrical-systems.jpg",
  },
  {
    icon: Factory,
    title: "Secteur Industriel",
    description:
      "Installations électriques industrielles haute tension, automatismes et systèmes de contrôle pour l'industrie manufacturière.",
    features: ["Haute tension", "Automatismes", "Contrôle industriel", "Maintenance préventive"],
    image: "/industrial-electrical-installation-factory.jpg",
  },
  {
    icon: Hospital,
    title: "Établissements de Santé",
    description:
      "Installations spécialisées pour hôpitaux, cliniques et laboratoires avec respect des normes sanitaires strictes.",
    features: ["Blocs opératoires", "Imagerie médicale", "Alimentation secours", "Normes sanitaires"],
    image: "/hospital-electrical-systems-medical-equipment.jpg",
  },
  {
    icon: GraduationCap,
    title: "Établissements Scolaires",
    description:
      "Équipements électriques pour écoles, universités et centres de formation avec solutions pédagogiques intégrées.",
    features: ["Salles de classe", "Laboratoires", "Amphithéâtres", "Systèmes audiovisuels"],
    image: "/school-electrical-installation-classroom.jpg",
  },
  {
    icon: ShoppingCart,
    title: "Espaces Commerciaux",
    description:
      "Éclairage commercial, systèmes de sécurité et installations électriques pour magasins et centres commerciaux.",
    features: ["Éclairage vitrine", "Systèmes de sécurité", "Caisses automatiques", "Signalétique lumineuse"],
    image: "/commercial-space-electrical-lighting-retail.jpg",
  },
]

const maintenanceServices = [
  {
    icon: Shield,
    title: "Maintenance Préventive",
    description: "Inspections régulières et entretien programmé pour éviter les pannes et optimiser la durée de vie.",
  },
  {
    icon: Zap,
    title: "Dépannage d'Urgence",
    description: "Intervention rapide 24h/24 pour résoudre les pannes électriques critiques.",
  },
  {
    icon: Cog,
    title: "Modernisation",
    description: "Mise à niveau des installations existantes avec les dernières technologies.",
  },
]

export default function ActivitesPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Nos Activités</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Des solutions électriques complètes pour tous les secteurs, du résidentiel à l'industriel
            </p>
          </div>
        </div>
      </section>

      {/* Main Activities */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Nos Domaines d'Intervention</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Une expertise reconnue dans tous les secteurs d'activité
            </p>
          </div>

          <div className="space-y-16">
            {activities.map((activity, index) => (
              <div
                key={activity.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <activity.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">{activity.title}</h3>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6 text-pretty">{activity.description}</p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {activity.features.map((feature) => (
                      <div key={feature} className="flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild>
                    <Link href="/contact">
                      Demander un devis
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <img
                    src={activity.image || "/placeholder.svg"}
                    alt={activity.title}
                    className="rounded-lg shadow-card w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Services */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Services de Maintenance</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Assurez la pérennité et la performance de vos installations électriques
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {maintenanceServices.map((service) => (
              <Card key={service.title} className="border-0 shadow-soft">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground text-pretty">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/contact">
                Planifier une maintenance
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Notre Processus</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Une méthodologie éprouvée pour la réussite de vos projets
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Étude & Conseil</h3>
              <p className="text-muted-foreground text-pretty">
                Analyse de vos besoins et conception de solutions sur mesure
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Planification</h3>
              <p className="text-muted-foreground text-pretty">
                Établissement du planning et coordination des ressources
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Réalisation</h3>
              <p className="text-muted-foreground text-pretty">
                Installation par nos équipes certifiées avec suivi qualité
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold mb-3">Suivi</h3>
              <p className="text-muted-foreground text-pretty">Mise en service, formation et maintenance préventive</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
