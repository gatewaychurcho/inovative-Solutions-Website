export type PageType = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'packages' 
  | 'portfolio' 
  | 'quote' 
  | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  longDesc?: string;
  iconName: string;
  icon?: string;
  badge?: string;
  benefits: string[];
  deliverables: string[];
  technologies: string[];
  idealFor: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  period?: string;
  description: string;
  popular?: boolean;
  features: string[];
  recommendedFor: string;
  bestFor?: string;
  deliveryTime: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'web' | 'marketing' | 'graphics' | 'pos' | 'software';
  categoryLabel: string;
  client: string;
  description: string;
  image: string;
  year?: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface PillarItem {
  id: string;
  title: string;
  desc: string;
  description?: string;
  icon: string;
}

export interface CompanyContact {
  name: string;
  legalName: string;
  tagline: string;
  headline: string;
  motto: string;
  missionStatement: string;
  phones: { number: string; label: string; primary: boolean }[];
  email: string;
  address: {
    shop: string;
    building: string;
    landmark: string;
    city: string;
    country: string;
  };
  operatingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  stats: { label: string; value: string }[];
}

export interface ClientItem {
  id: string;
  name: string;
  category: 'software' | 'website';
  categoryLabel: string;
  serviceProvided?: string;
  industry: string;
  location: string;
  description: string;
  deliverables: string[];
  metrics: { label: string; value: string };
  badge?: string;
  image?: string;
}
