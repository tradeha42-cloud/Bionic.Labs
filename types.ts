export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  status: 'LIVE' | 'BETA' | 'SOON';
  badges?: string[]; // Added for multiple badges support
  gradient: string;
  icon: 'card' | 'chart' | 'car';
  link: string;
}

export interface Testimonial {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  quote: string;
}

export interface RoadmapItem {
  quarter: string;
  title: string;
  description: string;
  done: boolean;
  icon?: string; // For visual icons
}

export interface User {
  email: string;
  role: 'admin' | 'user';
}

export interface Stat {
  label: string;
  value: string;
  growth: string;
}