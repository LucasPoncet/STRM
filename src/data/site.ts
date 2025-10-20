export const site = {
  name: "STRM",
  year: new Date().getFullYear(),
  contact: {
    phone: "+33 4 23 45 67 89",
    email: "contact@strm.fr",
    city: "Annecy, France",
    address: "Centre Bonlieu - ABS, 1 Rue Jean Jaures, 74000 Annecy"
  },
  routes: {
    about: "/entreprise",
    activities: "/activites",
    commitments: "/engagements",
    careers: "/rejoignez-nous", // use slug-based jobs later
    legal: "/MentionsLegales",
    privacy: "/Confidentialite",
    cookies: "/Cookies",
  },
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/strm", icon: "facebook" as const },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/strm", icon: "linkedin" as const },
  ],
}
