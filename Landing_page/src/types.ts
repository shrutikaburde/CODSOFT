export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // From lucide-react
  gradient: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  tag: string;
  features: string[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  feedback: string;
  avatarUrl: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
  gradient: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
