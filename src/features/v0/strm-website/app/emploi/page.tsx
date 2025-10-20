import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Clock,
  Users,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Mail,
  Phone,
  Calendar,
  Building,
} from "lucide-react"

const jobOffers = [
  {
    id: 1,
    title: "Électricien Bâtiment H/F",
    department: "Technique",
    location: "Paris (75)",
    type: "CDI",
    experience: "2-5 ans",
    description:
      "Nous recherchons un électricien expérimenté pour rejoindre notre équipe technique sur des projets de construction neuve et rénovation.",
    requirements: [
      "CAP/BEP Électricité ou équivalent",
      "Expérience en électricité bâtiment",
      "Habilitation électrique BR",
      "Permis B exigé",
    ],
    benefits: ["Salaire attractif selon profil", "Véhicule de service", "Formation continue", "Mutuelle d'entreprise"],
    posted: "Il y a 3 jours",
  },
  {
    id: 2,
    title: "Chef de Projet Électricité H/F",
    department: "Management",
    location: "Lyon (69)",
    type: "CDI",
    experience: "5-10 ans",
    description:
      "Pilotage de projets électriques complexes, coordination des équipes et relation client pour des projets tertiaires et industriels.",
    requirements: [
      "Ingénieur ou Master en électricité",
      "Expérience en gestion de projet",
      "Maîtrise des logiciels de CAO",
      "Anglais professionnel",
    ],
    benefits: ["Package salarial compétitif", "Télétravail partiel", "Formation certifiante", "Évolution de carrière"],
    posted: "Il y a 1 semaine",
  },
  {
    id: 3,
    title: "Technicien Maintenance H/F",
    department: "Maintenance",
    location: "Marseille (13)",
    type: "CDI",
    experience: "1-3 ans",
    description:
      "Maintenance préventive et curative sur installations électriques industrielles, intervention d'urgence et optimisation des équipements.",
    requirements: [
      "BTS Électrotechnique ou équivalent",
      "Habilitations électriques H0V-B0V-BR-BC",
      "Expérience en maintenance industrielle",
      "Disponibilité pour astreintes",
    ],
    benefits: ["Prime d'astreinte", "Formation technique continue", "Équipements fournis", "Évolution vers expertise"],
    posted: "Il y a 5 jours",
  },
  {
    id: 4,
    title: "Apprenti Électricien H/F",
    department: "Formation",
    location: "Toulouse (31)",
    type: "Apprentissage",
    experience: "Débutant",
    description:
      "Formation en alternance pour devenir électricien qualifié, accompagnement par des professionnels expérimentés.",
    requirements: [
      "Niveau 3ème minimum",
      "Motivation et sérieux",
      "Inscription en CAP Électricité",
      "Permis B souhaité",
    ],
    benefits: ["Formation rémunérée", "Encadrement personnalisé", "Possibilité d'embauche", "Expérience terrain"],
    posted: "Il y a 2 jours",
  },
]

const departments = [
  { name: "Technique", count: 8, icon: Briefcase },
  { name: "Management", count: 3, icon: Users },
  { name: "Maintenance", count: 5, icon: Clock },
  { name: "Formation", count: 2, icon: GraduationCap },
]

export default function EmploiPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Rejoignez-nous</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Découvrez nos opportunités de carrière et construisez votre avenir avec STRM
            </p>
          </div>
        </div>
      </section>

      {/* Departments Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Nos Départements</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Des opportunités dans tous nos pôles d'expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept) => (
              <Card key={dept.name} className="border-0 shadow-soft hover:shadow-card transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <dept.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{dept.name}</h3>
                  <p className="text-2xl font-bold text-primary">{dept.count}</p>
                  <p className="text-sm text-muted-foreground">postes ouverts</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Offers */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Offres d'Emploi</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Trouvez le poste qui correspond à vos ambitions
            </p>
          </div>

          <div className="space-y-6">
            {jobOffers.map((job) => (
              <Card key={job.id} className="border-0 shadow-soft hover:shadow-card transition-shadow">
                <CardContent className="p-8">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Job Info */}
                    <div className="lg:col-span-2">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <h3 className="text-2xl font-bold text-foreground">{job.title}</h3>
                        <Badge variant="secondary">{job.department}</Badge>
                        <Badge variant="outline">{job.type}</Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 mb-6 text-muted-foreground">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-2" />
                          <span>{job.experience}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{job.posted}</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6 text-pretty">{job.description}</p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-foreground mb-3">Profil recherché :</h4>
                          <ul className="space-y-2">
                            {job.requirements.map((req, index) => (
                              <li key={index} className="flex items-start">
                                <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-foreground mb-3">Nous proposons :</h4>
                          <ul className="space-y-2">
                            {job.benefits.map((benefit, index) => (
                              <li key={index} className="flex items-start">
                                <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Apply Section */}
                    <div className="lg:col-span-1">
                      <Card className="border border-primary/20 bg-primary/5">
                        <CardContent className="p-6">
                          <h4 className="font-semibold text-foreground mb-4 text-center">Postuler</h4>

                          <div className="space-y-4">
                            <Button className="w-full" size="lg">
                              <Mail className="h-4 w-4 mr-2" />
                              Envoyer CV
                            </Button>

                            <div className="text-center">
                              <p className="text-sm text-muted-foreground mb-2">Ou contactez-nous :</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-center text-sm">
                                  <Phone className="h-3 w-3 mr-2" />
                                  <span>01 23 45 67 89</span>
                                </div>
                                <div className="flex items-center justify-center text-sm">
                                  <Mail className="h-3 w-3 mr-2" />
                                  <span>rh@strm.fr</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Pourquoi nous rejoindre ?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Les avantages de travailler chez STRM
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-soft text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Formation Continue</h3>
                <p className="text-muted-foreground text-pretty">
                  Développez vos compétences avec nos programmes de formation et certifications professionnelles
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Équipe Dynamique</h3>
                <p className="text-muted-foreground text-pretty">
                  Rejoignez une équipe passionnée et bienveillante dans un environnement de travail stimulant
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Projets Variés</h3>
                <p className="text-muted-foreground text-pretty">
                  Participez à des projets diversifiés et innovants dans tous les secteurs d'activité
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <a href="mailto:rh@strm.fr">
                Candidature Spontanée
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
