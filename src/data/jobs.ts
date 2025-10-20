export interface Job {
  id: number | string;
  title: string;
  location: string;
  posted_date: string;
  description: string;
  experience_min_years?: number | null;
  experience_max_years?: number | null;
  categories: { id: string | number; name: string }[];
  contract_types: { id: string | number; name: string }[];
  sections?: {
    id: number | string;
    heading: string;
    kind: "profile" | "benefits" | string;
    order?: number;
    points: { id: number | string; content: string }[];
  }[];
}

export const jobs: Job[] = [
  {
    id: 8,
    title: "Électricien Bâtiment H/F",
    description:
      "Nous recherchons un électricien expérimenté pour rejoindre notre équipe technique sur des projets de construction neuve et rénovation.",
    experience_max_years: null,
    experience_min_years: null,
    location: "Annecy (74)",
    posted_date: "2025-10-09",
    categories: [{ id: 1, name: "Technique" }],
    contract_types: [{ id: 1, name: "CDI" }],
    sections: [
      {
        id: 34,
        heading: "Profil recherché",
        kind: "profile",
        order: 0,
        points: [
          { id: 170, content: "CAP/BEP Électricité ou équivalent" },
          { id: 171, content: "Expérience en électricité bâtiment" },
          { id: 172, content: "Habilitation électrique BR" },
          { id: 173, content: "Permis B exigé" },
        ],
      },
      {
        id: 35,
        heading: "Nous proposons",
        kind: "benefits",
        order: 0,
        points: [
          { id: 174, content: "Salaire attractif selon profil" },
          { id: 175, content: "Véhicule de service" },
          { id: 176, content: "Formation continue" },
          { id: 177, content: "Mutuelle d'entreprise" },
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Chef de Projet Électricité H/F",
    description:
      "Pilotage de projets électriques complexes, coordination des équipes et relation client pour des projets tertiaires et industriels.",
    experience_max_years: null,
    experience_min_years: null,
    location: "Annemasse (74)",
    posted_date: "2025-10-09",
    categories: [{ id: 2, name: "Management" }],
    contract_types: [{ id: 1, name: "CDI" }],
    sections: [
      {
        id: 36,
        heading: "Profil recherché",
        kind: "profile",
        order: 0,
        points: [
          { id: 178, content: "Ingénieur ou Master en électricité" },
          { id: 179, content: "Expérience en gestion de projet" },
          { id: 180, content: "Maîtrise des logiciels de CAO" },
          { id: 181, content: "Anglais professionnel" },
        ],
      },
      {
        id: 37,
        heading: "Nous proposons",
        kind: "benefits",
        order: 0,
        points: [
          { id: 182, content: "Package salarial compétitif" },
          { id: 183, content: "Télétravail partiel" },
          { id: 184, content: "Formation certifiante" },
          { id: 185, content: "Évolution de carrière" },
        ],
      },
    ],
  },
  {
    id: 10,
    title: "Apprenti Électricien H/F",
    description:
      "Formation en alternance pour devenir électricien qualifié, accompagnement par des professionnels expérimentés.",
    experience_max_years: null,
    experience_min_years: null,
    location: "Saint-Julien-en-Genevois (74)",
    posted_date: "2025-10-09",
    categories: [{ id: 3, name: "Formation" }],
    contract_types: [{ id: 2, name: "Apprentissage" }],
    sections: [
      {
        id: 38,
        heading: "Profil recherché",
        kind: "profile",
        order: 0,
        points: [
          { id: 186, content: "Niveau 3ème minimum" },
          { id: 187, content: "Motivation et sérieux" },
          { id: 188, content: "Inscription en CAP Électricité" },
          { id: 189, content: "Permis B souhaité" },
        ],
      },
      {
        id: 39,
        heading: "Nous proposons",
        kind: "benefits",
        order: 0,
        points: [
          { id: 190, content: "Formation rémunérée" },
          { id: 191, content: "Encadrement personnalisé" },
          { id: 192, content: "Possibilité d'embauche" },
          { id: 193, content: "Expérience terrain" },
        ],
      },
    ],
  },
  {
    id: 11,
    title: "Technicien Maintenance H/F",
    description:
      "Maintenance préventive et curative sur installations électriques industrielles, intervention d'urgence et optimisation des équipements.",
    experience_max_years: null,
    experience_min_years: null,
    location: "Cruseilles (74)",
    posted_date: "2025-10-12",
    categories: [{ id: 4, name: "Maintenance" }],
    contract_types: [{ id: 1, name: "CDI" }],
    sections: [
      {
        id: 40,
        heading: "Profil recherché",
        kind: "profile",
        order: 10,
        points: [
          { id: 194, content: "BTS Électrotechnique ou équivalent" },
          {
            id: 195,
            content: "Habilitations électriques H0V-B0V-BR-BC",
          },
          {
            id: 196,
            content: "Expérience en maintenance industrielle",
          },
          { id: 197, content: "Disponibilité pour astreintes" },
        ],
      },
      {
        id: 41,
        heading: "Nous proposons",
        kind: "benefits",
        order: 20,
        points: [
          { id: 198, content: "Prime d'astreinte" },
          { id: 199, content: "Formation technique continue" },
          { id: 200, content: "Équipements fournis" },
          { id: 201, content: "Évolution vers expertise" },
        ],
      },
    ],
  },
];
