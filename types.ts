export type Language = 'en' | 'de';

export interface NavContent {
  home: string;
  work: string;
  services: string;
  about: string;
  contact: string;
  bookCall: string;
}

export interface HeroContent {
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trustedBy: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  tag: string;
}

export interface ServicesContent {
  sectionTitle: string;
  subtitle: string;
  items: {
    brand: ServiceItem;
    web: ServiceItem;
    strategy: ServiceItem;
    content: ServiceItem;
  };
}

export interface WorkContent {
  sectionTitle: string;
  subtitle: string;
  viewCase: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AboutContent {
  sectionTitle: string;
  bioTitle: string;
  bioText: string[];
  faqTitle: string;
  faqs: FAQItem[];
}

export interface ContactContent {
  title: string;
  subtitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  budgetPlaceholder: string;
  messagePlaceholder: string;
  submitButton: string;
}

export interface FooterContent {
  company: string;
  legal: string;
  rights: string;
}

export interface Translation {
  nav: NavContent;
  hero: HeroContent;
  services: ServicesContent;
  work: WorkContent;
  about: AboutContent;
  contact: ContactContent;
  footer: FooterContent;
}