// src/data/partners.ts

export interface Partner {
  id: number;
  name: string;
  logo: string;
  website: string;
}

export const partners: Partner[] = [
  {
    id: 1,
    name: "Électricité de France (EDF)",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/%C3%89lectricit%C3%A9_de_France_logo.svg",
    website: "https://www.edf.fr/",
  },
  {
    id: 2,
    name: "Bouygues Construction",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Bouygues_Construction_logo.svg",
    website: "https://www.bouygues-construction.com/",
  },
  {
    id: 3,
    name: "Schneider Electric",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Schneider_Electric_2007.svg",
    website: "https://www.se.com/",
  },
  {
    id: 4,
    name: "TotalEnergies",
    logo: "https://upload.wikimedia.org/wikipedia/fr/f/f7/Logo_TotalEnergies.svg",
    website: "https://totalenergies.com/",
  },
  {
    id: 5,
    name: "Engie",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Logo-engie.svg",
    website: "https://www.engie.com/",
  },
  {
    id: 6,
    name: "Siemens",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Siemens-logo.svg",
    website: "https://www.siemens.com/",
  },
];
