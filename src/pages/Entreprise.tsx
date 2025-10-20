import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button"; 
import {
  Users,
  Target,
  Lightbulb,
  TrendingUp,
  MapPin,
  Calendar,
  ArrowRight,
} from "lucide-react";

export default function Entreprise() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Notre Entreprise</h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
            Histoire, valeurs et organisation de STRM.
          </p>
        </div>
      </section>

      {/* Histoire */}
      <section id="histoire" className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">Notre Histoire</h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2023 — Les Débuts</h3>
                  <p className="text-muted-foreground text-pretty">
                    Naissance de STRM pour apporter expertise et fiabilité aux projets électriques.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2024 — Expansion</h3>
                  <p className="text-muted-foreground text-pretty">
                    Tertiaire et industriel, nouvelles antennes, structuration des pôles.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2025 — Innovation</h3>
                  <p className="text-muted-foreground text-pretty">
                    Smart, IRVE, solaire, performance énergétique.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mt-1">
                  <Target className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Aujourd’hui</h3>
                  <p className="text-muted-foreground text-pretty">
                    Projets livrés, équipes engagées, exigence constante.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image histoire (à remplacer) */}
          <div className="relative">
            <img
              src="" // ex: "/images/strm-siege.jpg"
              alt="Siège STRM"
              className="rounded-lg shadow-card w-full"
            />
          </div>
        </div>
      </section>

      {/* Organisation & Gouvernance */}
      <section id="gouvernance" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Organisation & Gouvernance</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Des pôles d’expertise pour l’excellence opérationnelle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                ring: "bg-primary/10",
                title: "Direction Générale",
                text: "Vision, stratégie et pilotage global.",
              },
              {
                icon: <Target className="h-8 w-8 text-primary" />,
                ring: "bg-primary/10",
                title: "Pôle Technique",
                text: "BE, méthodes, R&D, conformité normes.",
              },
              {
                icon: <MapPin className="h-8 w-8 text-primary" />,
                ring: "bg-primary/10",
                title: "Pôle Opérationnel",
                text: "Conduite de travaux, coordination, qualité.",
              },
              {
                icon: <TrendingUp className="h-8 w-8 text-secondary" />,
                ring: "bg-secondary/10",
                title: "Pôle Commercial",
                text: "Relation client, chiffrage, sur-mesure.",
              },
              {
                icon: <Users className="h-8 w-8 text-secondary" />,
                ring: "bg-secondary/10",
                title: "Pôle RH",
                text: "Recrutement, formation, compétences.",
              },
              {
                icon: <Lightbulb className="h-8 w-8 text-secondary" />,
                ring: "bg-secondary/10",
                title: "Pôle Innovation",
                text: "Technologies smart et énergies durables.",
              },
            ].map((c, i) => (
              <div key={i} className="rounded-lg border-0 shadow-soft bg-card">
                <div className="p-8 text-center">
                  <div className={`w-16 h-16 ${c.ring} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    {c.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{c.title}</h3>
                  <p className="text-muted-foreground text-pretty">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl font-bold text-foreground mb-6">Notre Mission</h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              Accompagner chaque projet avec des solutions innovantes, sûres et durables.
            </p>
            <p className="text-lg text-muted-foreground text-pretty">
              Adapter notre approche aux besoins spécifiques en respectant délais, budget et normes.
            </p>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-4xl font-bold text-foreground mb-6">Notre Vision</h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              Être la référence des services électriques en expertise, innovation et impact environnemental.
            </p>
            <p className="text-lg text-muted-foreground text-pretty">
              Intégrer technologies connectées et énergies renouvelables dans nos réalisations.
            </p>
          </div>
        </div>

        <div className="text-center mt-16">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
          >
            <Link to="/contact">
              Discuter de votre projet
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
