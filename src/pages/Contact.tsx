import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Building,
  MessageSquare,
} from "lucide-react";
import { site } from "../data/site";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/Button";

const contactInfo = [
  {
    icon: Building,
    title: "Siège Social",
    details: [site.contact.address],
  },
  {
    icon: Phone,
    title: "Téléphone",
    details: [site.contact.phone, "Service client : +33 1 23 45 67 90"],
  },
  {
    icon: Mail,
    title: "Email",
    details: [site.contact.email, "devis@strm.fr"],
  },
  {
    icon: Clock,
    title: "Horaires",
    details: ["Lun - Ven : 8h00 - 18h00", "Sam : 9h00 - 12h00"],
  },
];
export default function Contact() {
  return (
    <div className="text-foreground bg-background">
      {/**hero section **/}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Contactez-nous
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
              Parlons de votre projet électrique. Notre équipe est là pour vous
              accompagner
            </p>
          </div>
        </div>
      </section>
      {/** Nos coordonées */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6 text-balance">
              Nos Coordonées
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Plusieurs moyens de nous joindre selon vos préférences
            </p>
          </div>
        </div>
        {/* --- Contact cards responsive grid --- */}
        <div className="mx-6 md:mx-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {contactInfo.map((info) => (
            <Card
              key={info.title}
              className="h-full border border-border/60 hover:shadow-card transition-shadow"
            >
              <CardContent className="p-5 lg:p-6">
                <div className="flex items-start gap-4">
                  <div className="size-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base lg:text-lg font-semibold text-foreground mb-1.5">
                      {info.title}
                    </h3>

                    {/* Texte plus compact sur grand écran */}
                    <div className="space-y-1.5 text-sm lg:text-[15px] text-muted-foreground">
                      {info.details.map((detail, i) => {
                        // Liens cliquables quand pertinent
                        const isPhone =
                          typeof detail === "string" &&
                          detail.replace(/\s/g, "").startsWith("+33");
                        const isEmail =
                          typeof detail === "string" && detail.includes("@");
                        if (isPhone) {
                          const tel =
                            detail
                              .match(/\+[\d\s]+/g)?.[0]
                              ?.replace(/\s/g, "") ?? "";
                          return (
                            <p key={i}>
                              <a
                                href={`tel:${tel}`}
                                className="hover:underline"
                              >
                                {detail}
                              </a>
                            </p>
                          );
                        }
                        if (isEmail) {
                          return (
                            <p key={i}>
                              <a
                                href={`mailto:${detail}`}
                                className="hover:underline"
                              >
                                {detail}
                              </a>
                            </p>
                          );
                        }
                        return <p key={i}>{detail}</p>;
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Contact */}
        <Card className="border border-primary/20 bg-primary/5 mt-8 mx-12">
          <CardContent className="p-6">
            <div className="flex items-center mb-4">
              <MessageSquare className="h-6 w-6 text-primary mr-3" />
              <h3 className="text-lg font-semibold text-foreground">
                Contact Rapide
              </h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Pour une réponse immédiate, appelez-nous directement :
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="flex-1">
                <a href="tel:+33123456789">
                  <Phone className="h-4 w-4 mr-2" />
                  Appeler maintenant
                </a>
              </Button>
              <Button
                variant="outline"
                asChild
                className="flex-1 bg-transparent"
              >
                <a href="mailto:contact@strm.fr">
                  <Mail className="h-4 w-4 mr-2" />
                  Email direct
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
              Nous Trouver
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Notre siège social au cœur de Paris
            </p>
          </div>

          <Card className="border-0 shadow-card overflow-hidden">
            <div className="h-96 bg-muted flex items-center justify-center mx-6 rounded">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Carte Interactive
                </h3>
                <p className="text-muted-foreground">
                  Centre Bonlieu - ABS, 1 Rue Jean Jaures, 74000 Annecy
                </p>
                <Button className="mt-4" asChild>
                  <a
                    href={`https://maps.google.com/?q=${site.contact.address}`}
                    target="_blank"
                  >
                    Ouvrir dans Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
