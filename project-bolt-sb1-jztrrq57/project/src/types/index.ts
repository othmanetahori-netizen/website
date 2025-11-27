export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Student {
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface WebinarInfo {
  title: string;
  djName: string;
  djBio: string;
  date: string;
  time: string;
  description: string;
  liveLink: string;
}
