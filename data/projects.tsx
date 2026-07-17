export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link?: string;
  status: 'Terminé' | 'En cours' | 'Prototype';
}

export const projects: Project[] = [
    {
        id: 'chroniques-ruine-1',
        title: 'Les Chroniques de la ruine - Livre 1',
        description: 'Rédaction en cours d\'un récit fantasy en 5 tomes.',
        tags: ['Écriture', 'Fantasy'],
        imageUrl: '/images/chronique-ruine-1.png',
        link: 'https://www.wattpad.com/story/408257616-les-chroniques-de-la-ruine-livre-1',
        status: 'En cours'
    },
    {
        id: 'fiole-sang',
        title: 'De Fiole et de Sang',
        description: 'Rédaction en cours d’un récit Fantastique / Fantasy.',
        tags: ['Écriture', 'Fantasy', 'Fantastique'],
        imageUrl: '/images/fiole-sang.png',
        link: 'https://www.wattpad.com/story/396670396-de-fiole-et-de-sang',
        status: 'En cours'
    },
    {
        id: 'fil-rouge',
        title: 'Le Club du fil Rouge',
        description: 'Adaptation du jeu vidéo “The Red String Club” et auto-publication',
        tags: ['Écriture', 'Science-Fiction', 'Cyberpunk'],
        imageUrl: '/images/fil-rouge.jpg',
        link: 'https://amzn.eu/d/0dk29vM6',
        status: 'Terminé'
    },
    {
        id: "shards-of-itamora",
        title: "Shards of Itamora",
        description: "Création d’un univers et des règles d’un jeu de rôle fantasy. (En cours de réécriture)",
        tags: ['Écriture', 'Fantasy', 'Jeu de rôle'],
        imageUrl: '/images/shards-of-itamora.png',
        link: '',
        status: 'En cours'
    },
    {
        id: "Schubert-la-vie-et-moi",
        title: "Schubert, la vie et moi",
        description: "Production d’une pièce de théâtre avec Classe Départ",
        tags: ['Théâtre'],
        imageUrl: '/images/schubert-la-vie-et-moi.jpeg',
        link: '',
        status: 'Terminé'
    },
    {
        id:'youtube-channel',
        title: 'Chaîne YouTube',
        description: 'Création d’une chaîne YouTube de blind test et de quiz en tout genre.',
        tags: ['Vidéo', 'Blind Test', 'Quiz', 'Montage', "Création de contenu"],
        imageUrl: '/images/lepidopterae.png',
        link: 'https://www.youtube.com/@lepidopterae',
        status: 'En cours'
    }
]