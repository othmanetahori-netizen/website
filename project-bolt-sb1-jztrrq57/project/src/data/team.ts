import { Student, WebinarInfo } from '../types';

export const students: Student[] = [
  {
    name: "Marie Dubois",
    role: "Chef de Projet & Développement Frontend",
    description: "Passionnée par le design d'interfaces et l'expérience utilisateur, Marie coordonne l'équipe et s'assure que le site offre une navigation fluide et intuitive.",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
  },
  {
    name: "Thomas Martin",
    role: "Développeur Backend & SEO",
    description: "Expert en optimisation et en référencement, Thomas veille à ce que notre site soit performant et bien positionné dans les moteurs de recherche.",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
  },
  {
    name: "Sophie Bernard",
    role: "Rédactrice de Contenu & Recherche Musicale",
    description: "Mélomane avertie, Sophie recherche et rédige tous les contenus du site, des articles aux questions du quiz, avec rigueur et passion.",
    image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg"
  }
];

export const webinarInfo: WebinarInfo = {
  title: "Soirée Live Mix avec DJ Sonic Wave",
  djName: "DJ Sonic Wave",
  djBio: "Alexandre Leroux, alias DJ Sonic Wave, est un DJ et producteur français reconnu pour ses sets éclectiques mélangeant house, techno et musique électronique. Avec plus de 15 ans d'expérience sur les scènes européennes, il apporte son expertise et sa passion pour éduquer la nouvelle génération de producteurs.",
  date: "15 Mars 2024",
  time: "20h00 - 22h00 CET",
  description: "Rejoignez-nous pour une session live exceptionnelle où DJ Sonic Wave partagera ses techniques de mixage, discutera de l'évolution de la musique électronique, et répondra à vos questions en direct. Une soirée interactive pour tous les passionnés de musique !",
  liveLink: "https://meet.jit.si/MusiqueProjetUniversitaire2024"
};
