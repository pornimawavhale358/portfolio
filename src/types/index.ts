export interface Project {
  id: number;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  github: string;
  demo: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
