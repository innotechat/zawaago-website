export interface Service {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  category: string;
  outcome: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  timeframe: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
  metrics: {
    revenue?: string;
    efficiency?: string;
    satisfaction?: string;
  };
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  office: string;
  bio: string;
  image: string;
  linkedin?: string;
  expertise: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  keyTakeaways: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  services: string[];
  image: string;
  caseStudies: string[];
  benchmark: string;
}