// src/components/Footer.tsx
import { Link, NavLink } from "react-router-dom"
import { Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { site } from "../data/site"

const socialIcons = {
  facebook: Facebook,
  linkedin: Linkedin,
}

function SocialLink({ kind, href, label }: { kind: keyof typeof socialIcons; href: string; label: string }) {
  const Icon = socialIcons[kind]
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center text-primary-foreground/80 hover:text-primary-foreground transition-colors"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </a>
  )
}

function FooterNavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "rounded-md focus-visible:outline-2 focus-visible:outline-ring",
          "text-primary-foreground/80 hover:text-primary-foreground transition-colors",
          isActive && "underline underline-offset-4",
        ]
          .filter(Boolean)
          .join(" ")
      }
    >
      {children}
    </NavLink>
  )
}

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo + description */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="mb-4 text-2xl font-bold">{site.name}</h3>
            <p className="mb-4 max-w-md text-primary-foreground/80">
              Votre partenaire de confiance pour tous vos projets électriques. Excellence, innovation et sécurité.
            </p>

            {/* Socials */}
            <div className="flex space-x-4">
              {site.socials.map((s) => (
                <SocialLink key={s.name} kind={s.icon} href={s.href} label={s.name} />
              ))}
            </div>
          </div>

          {/* Liens rapides */}
          <nav aria-label="Liens rapides">
            <h4 className="mb-4 font-semibold">Liens rapides</h4>
            <ul className="space-y-2">
              <li><FooterNavLink to={site.routes.about}>À propos</FooterNavLink></li>
              <li><FooterNavLink to={site.routes.activities}>Nos activites</FooterNavLink></li>
              <li><FooterNavLink to={site.routes.commitments}>Engagements</FooterNavLink></li>
              <li><FooterNavLink to={site.routes.careers}>Carrières</FooterNavLink></li>
            </ul>
          </nav>

          {/* Contact */}
          <section aria-label="Coordonnées">
            <h4 className="mb-4 font-semibold">Contact</h4>
            <address className="space-y-2 not-italic">
              <p className="flex items-center space-x-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <a href={`tel:${site.contact.phone.replace(/\s+/g, "")}`} className="hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring rounded-md">
                  {site.contact.phone}
                </a>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <a href={`mailto:${site.contact.email}`} className="hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring rounded-md">
                  {site.contact.email}
                </a>
              </p>
              <p className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{site.contact.city}</span>
              </p>
            </address>
          </section>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="text-sm text-primary-foreground/60">© {site.year} {site.name}. Tous droits réservés.</p>
            <div className="mt-4 flex space-x-6 md:mt-0">
              <Link to={site.routes.legal} className="text-sm text-primary-foreground/60 hover:text-primary-foreground/80 transition-colors">
                Mentions légales
              </Link>
              <Link to={site.routes.privacy} className="text-sm text-primary-foreground/60 hover:text-primary-foreground/80 transition-colors">
                Politique de confidentialité
              </Link>
              <Link to={site.routes.cookies} className="text-sm text-primary-foreground/60 hover:text-primary-foreground/80 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
