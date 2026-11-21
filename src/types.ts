export type Page = 'home' | 'download' | 'contact';

export interface DownloadPlatform {
  id: string;
  name: string;
  os: 'mac' | 'windows' | 'browser' | 'store';
  badge: string;
  version: string;
  filename: string;
  size: string;
  requirements: string;
  downloadUrl: string;
  icon: string;
  isRecommended?: boolean;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'technical' | 'privacy';
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
