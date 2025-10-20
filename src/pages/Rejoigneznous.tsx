import { useEffect, useState } from "react";
import { useMemo } from "react";
import { fetchJobs } from "../services/jobs";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  MapPin,
  Calendar,
  Briefcase,
  Mail,
  Phone,
  GraduationCap,
  Users,
  Building,
  ArrowRight,
  Wrench, 
  Cog, 
  Shield, 
  Home, 
  Building2, 
  Factory
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { site } from "../data/site";
import { jobs as staticJobs } from "../data/jobs";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Technique: Wrench,
  Management: Cog,
  Maintenance: Shield,
  Résidentiel: Home,
  Tertiaire: Building2,
  Industriel: Factory,
};

export default function RejoignezNous() {
  const [jobs, setJobs] = useState<any[]>([]);

  // useEffect(() => {
  //   fetchJobs().then(setJobs);
  // }, []);
  useEffect(() => {
  setJobs(staticJobs);
}, []);

  const departments = useMemo(() => {
  // group by CategoryLabel.name
  const counts = new Map<string, number>();
  for (const job of jobs) {
    for (const c of (job.categories ?? [])) {
      counts.set(c.name, (counts.get(c.name) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
}, [jobs]);

  console.log("RejoignezNous page loaded");
  if (!jobs.length) return <p className="text-center mt-20">Chargement…</p>;
  return (
    <div className="text-foreground bg-background">
      {/** Hero Section **/}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Rejoignez-nous
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Découvrez nos opportunités de carrière et construisez votre avenir
              avec STRM
            </p>
          </div>
        </div>
      </section>
      {/** Nos Départements **/}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6 text-balance">
              Nos Départements
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Des opportunités dans tous nos pôles d'expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept) => {
              const Icon = CATEGORY_ICONS[dept.name] ?? Users;
              return (
              <Card
                key={dept.name}
                className="border-0 shadow-soft hover:shadow-card transition-shadow"
              >
                <CardContent className="py-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{dept.name}</h3>
                  <p className="text-2xl font-bold text-primary">
                    {dept.count}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    postes ouverts
                  </p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>
      {/** Offres d'Emploi **/}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6 text-balance">
              Offres d'Emploi
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Trouvez le poste qui correspond à vos ambitions
            </p>
          </div>

          <div className="space-y-6">
            {jobs.map((job) => {
              // helpers (inline) to find the two sections
              const profile =
                job.sections?.find((s: any) => s.kind === "profile") ??
                job.sections?.find((s: any) =>
                  (s.heading || "").toLowerCase().includes("profil")
                );
              const benefits =
                job.sections?.find((s: any) => s.kind === "benefits") ??
                job.sections?.find((s: any) =>
                  (s.heading || "").toLowerCase().includes("propos")
                );

              // experience label
              const exp =
                job.experience_min_years || job.experience_max_years
                  ? `${job.experience_min_years ?? 0}${
                      job.experience_max_years
                        ? `–${job.experience_max_years}`
                        : "+"
                    } ans`
                  : null;

              return (
                <Card
                  key={job.id}
                  className="border-0 shadow-soft hover:shadow-card transition-shadow"
                >
                  <CardContent className="p-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Job Info (left 2/3) */}
                      <div className="lg:col-span-2">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <h3 className="text-2xl font-bold text-foreground">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {(job.categories ?? []).map((c: any) => (
                              <Badge key={`c-${c.id}`} variant="secondary">
                                {c.name}
                              </Badge>
                            ))}
                            {(job.contract_types ?? []).map((ct: any) => (
                              <Badge key={`ct-${ct.id}`} variant="outline">
                                {ct.name}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 mb-6 text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span>{job.location}</span>
                          </div>
                          {exp && (
                            <div className="flex items-center">
                              <Briefcase className="h-4 w-4 mr-2" />
                              <span>{exp}</span>
                            </div>
                          )}
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span>{job.posted_date}</span>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-6 text-pretty">
                          {job.description}
                        </p>

                        {/* Profil recherché & Nous proposons */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
                          {/* Profil recherché */}
                          <div className="p-6 rounded-lg bg-card shadow-soft">
                            <h4 className="font-semibold text-foreground mb-4 border-b pb-2">
                              {profile?.heading || "Profil recherché :"}
                            </h4>
                            {profile?.points?.length ? (
                              <ul className="space-y-2">
                                {profile.points.map((p: any) => (
                                  <li key={p.id} className="flex items-start">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                                    <span className="text-sm text-muted-foreground">
                                      {p.content}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">
                                Aucun profil précisé pour le moment.
                              </p>
                            )}
                          </div>

                          {/* Nous proposons */}
                          <div className="p-6 rounded-lg bg-card shadow-soft">
                            <h4 className="font-semibold text-foreground mb-4 border-b pb-2">
                              {benefits?.heading || "Nous proposons :"}
                            </h4>
                            {benefits?.points?.length ? (
                              <ul className="space-y-2">
                                {benefits.points.map((p: any) => (
                                  <li key={p.id} className="flex items-start">
                                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                                    <span className="text-sm text-muted-foreground">
                                      {p.content}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">
                                Aucun avantage spécifié pour le moment.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Apply (right 1/3) */}
                      <div className="lg:col-span-1">
                        <Card className="border border-primary/20 bg-primary/5">
                          <CardContent className="p-6">
                            <h4 className="font-semibold text-foreground mb-4 text-center">
                              Postuler
                            </h4>
                            <div className="space-y-4">
                              <Button className="w-full" size="lg" asChild>
                                <a href={`mailto:${site.contact.email}?subject=Candidature - ${job.title}`}>
                                  <Mail className="h-4 w-4 mr-2" />
                                  Envoyer CV
                                </a>
                              </Button>
                              <div className="text-center">
                                <p className="text-sm text-muted-foreground mb-2">
                                  Ou contactez-nous :
                                </p>
                                <div className="space-y-2">
                                  <div className="flex items-center justify-center text-sm">
                                    <Phone className="h-3 w-3 mr-2" />
                                    <span>{site.contact.phone}</span>
                                  </div>
                                  <div className="flex items-center justify-center text-sm">
                                    <Mail className="h-3 w-3 mr-2" />
                                    <span>{site.contact.email}</span>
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
              );
            })}
          </div>
        </div>
      </section>
      {/* Why Join Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
              Pourquoi nous rejoindre ?
            </h2>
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
                <h3 className="text-xl font-semibold mb-4">
                  Formation Continue
                </h3>
                <p className="text-muted-foreground text-pretty">
                  Développez vos compétences avec nos programmes de formation et
                  certifications professionnelles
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
                  Rejoignez une équipe passionnée et bienveillante dans un
                  environnement de travail stimulant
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
                  Participez à des projets diversifiés et innovants dans tous
                  les secteurs d'activité
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <a href={`mailto:${site.contact.email}`}>
                Candidature Spontanée
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
