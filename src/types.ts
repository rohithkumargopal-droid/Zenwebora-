/**
 * Types and interfaces for Zenwebora High-Performance Landing Page
 */

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
}

export interface FeaturePillar {
  id: string;
  num: string;
  title: string;
  description: string;
  iconName: string;
  benefits: string[];
}

export interface TemplateItem {
  id: string;
  title: string;
  type: "restaurant" | "portfolio" | "ecommerce" | "saas";
  typeName: string;
  description: string;
  imageUrl: string;
  lighthouseScore: number;
  features: string[];
  techStack: string[];
  liveUrl?: string;
}

export interface ClientPartner {
  id: string;
  name: string;
  logoText: string;
  industry: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  image: string;
}

export interface LeadSubmission {
  id?: string;
  name: string;
  email: string;
  project: string;
  budget?: string;
  timeline?: string;
  createdAt?: string;
}
