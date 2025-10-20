import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Menu, X } from "lucide-react";
import Logo from "/images/Logo_STRM_avec_fond.png";

const navigation = [
  { name: "Accueil", to: "/" },
  { name: "Entreprise", to: "/entreprise" },
  { name: "Activités", to: "/activites" },
  { name: "Engagements", to: "/engagements" },
  { name: "Offres d'emploi", to: "/rejoignez-nous" },
  { name: "Contact", to: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-primary/95 to-secondary/90 backdrop-blur supports-[backdrop-filter]:bg-primary/80 border-b border-primary/20 shadow-blue">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="hidden lg:flex items-center mr-4">
          <img
            src={Logo}
            alt="STRM Électricité"
            className="h-12 w-auto object-contain rounded-lg shadow-sm"
          />
        </div>

        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <span className="text-2xl font-bold text-white">STRM</span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex lg:hidden">
          <Button
            variant="ghost"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white hover:bg-white/10"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </Button>
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              className="text-sm font-semibold leading-6 text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md transition-all duration-200"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu — simple block under header */}
      {mobileMenuOpen && (
        <nav className="lg:hidden w-full bg-gradient-to-b from-primary to-secondary text-white shadow-lg border-t border-white/20">
          <div className="mx-auto max-w-7xl px-6 py-4">
            <div className="space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white/90 hover:bg-white/10 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
