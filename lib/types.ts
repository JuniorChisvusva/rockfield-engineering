export interface Counter {
  value: string;
  label: string;
}

export interface ValueItem {
  title: string;
  text: string;
}

export interface TimelineItem {
  year: string;
  text: string;
}

export interface Industry {
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface QuickLink {
  label: string;
  href: string;
}

export interface SocialLink {
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
}

export interface ContactInfo {
  phones: string[];
  email: string;
  address: {
    line1: string;
    line2: string;
    country: string;
    mapsQuery: string;
  };
}

export interface Brand {
  name: string;
  description: string;
  category: string;
  logo: string;
}
