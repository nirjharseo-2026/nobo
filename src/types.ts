/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'case-studies'
  | 'pricing'
  | 'blog'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface Route {
  id: PageId;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'Website' | 'Marketing' | 'Branding' | 'Automation';
  problem: string;
  solution: string;
  tech: string[];
  result: string;
  image: string;
  liveUrl?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  metrics: { label: string; value: string }[];
  overview: string;
  challenge: string;
  strategy: string[];
  results: string[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: {
    monthly: string;
    annual: string;
  };
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'AI' | 'Website Tips' | 'SEO' | 'Facebook Marketing' | 'Small Business' | 'ChatGPT' | 'Google AI Studio' | 'Automation';
  date: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export interface AuditResult {
  url: string;
  businessType: string;
  score: number;
  markdown: string;
}
