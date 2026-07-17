export interface EducationEntry {
  id: string;
  title: string;
  period: string;
  institution: string;
  description: string;
}

export const education: EducationEntry[] = [
  {
    id: 'bts-sio',
    title: 'BTS SIO Option B',
    period: '2019 - 2021',
    institution: 'IPSSI - Montigny le Bretonneux',
    description: 'BTS en développement informatique',
  },
  {
    id: 'bac-s-isn',
    title: 'BAC S Option ISN',
    period: '2019',
    institution: 'Lycée Jean Monnet - La Queue lez Yvelines',
    description: 'Bac Scientifique option Informatique et Science du numérique',
  },
];

export interface ExperienceEntry {
  id: string;
  title: string;
  period: string;
  organization: string;
  tasks?: string[];
  achievements?: string[];
  description?: string;
}

export const experience: ExperienceEntry[] = [
  {
    id: 'mediateur-culturel',
    title: 'Contrat Engagement Jeune - Médiateur Culturel',
    period: '2025 - 2026',
    organization: 'Classe Départ - Guyancourt',
    tasks: [
      'Produire et jouer dans un spectacle (Schubert, la vie, et moi)',
      'Préparer une action citoyenne (Participation à une maraude)',
      'Suivre des ateliers de théâtre, de chant et de danse',
      'Travailler son projet professionnel',
    ],
  },
  {
    id: 'service-civique-ludotheque',
    title: 'Service Civique en Ludothèque',
    period: '2024 - 2025',
    organization: 'Maison des Familles Flora Tristan - Plaisir',
    tasks: [
      'Accueillir et accompagner les publics',
      'Animer les séances de jeux auprès de publics familiaux, scolaires et spécifiques',
      'Inventorier et maintenir les jeux et les jouets lors de leur arrivée et pendant leur mise à disposition',
      'Gérer les prêts et les retours (Suivi des emprunts, relances)',
    ],
    achievements: [
      'Affiches pour la communication',
      'Documentation technique pour les nouveaux utilisateurs du logiciel de gestion de ludothèque',
    ],
  },
  {
    id: 'contrat-engagement-jeune',
    title: 'Contrat Engagement Jeune',
    period: '2022 & 2024',
    organization: 'Mission Locale - Rambouillet',
    description: "Suivi d'ateliers et préparation d'un projet professionnel",
  },
  {
    id: 'developpeur-fullstack',
    title: 'Développeur Fullstack en Alternance',
    period: '2020 - 2021',
    organization: 'Agecco - Mantes la Jolie',
    description: "Développement d'un réseau social pour écrivain",
  },
];
