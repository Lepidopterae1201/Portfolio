export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'animation-mediation',
    category: 'Animation et médiation',
    skills: [
      'Concevoir et animer des ateliers pour tous publics.',
      'Accompagnement de publics variés en ludothèque.',
      'Organiser des ateliers et des événements ludiques.',
    ],
  },
  {
    id: 'expertise-ludique-artistique',
    category: 'Expertise Ludique & Artistique',
    skills: [
      'Veille ludique (se renseigner et connaître les tendances en jeux de société/jeux de rôle).',
      'Théâtre (apprendre des textes et jouer un rôle sur scène).',
    ],
  },
  {
    id: 'creation-editorial',
    category: 'Création et Éditorial',
    skills: [
      'Écriture créative (rédiger des livres et des scénarios originaux).',
      'Conception graphique (créer des affiches et supports visuels).',
      "Création de jeux de rôle (concevoir des règles et l'univers).",
      'Communication (créer des supports pour promouvoir des événements).',
    ],
  },
  {
    id: 'technique-informatique',
    category: 'Technique & Informatique',
    skills: [
      'Développement FullStack (HTML / CSS / JS / Python / Frameworks).',
      'Documentation technique (rédiger un guide pour des logiciels).',
      'Bureautique (maîtrise des outils Word, Excel, etc.).',
      'Montage vidéo (DaVinci Resolve).',
    ],
  },
];
