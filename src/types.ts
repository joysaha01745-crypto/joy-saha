export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  link?: string;
}

export interface Skill {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface Tool {
  name: string;
  icon: string; // Lucide icon name or URL
}

export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  description: string;
  type: 'work' | 'education';
}
