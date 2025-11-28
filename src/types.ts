export interface Testimonial {
  name: string;
  location: string;
  text: string;
}

export interface Ingredient {
  name: string;
  benefit: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HowItWorksPoint {
  title: string;
  text: string;
}

export type PageView = 'home' | 'privacy' | 'terms' | 'disclaimer';
