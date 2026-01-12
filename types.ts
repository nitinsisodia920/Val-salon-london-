
export type View = 'home' | 'about' | 'hair' | 'beauty' | 'pricing' | 'gallery' | 'team' | 'faq' | 'contact';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryImage {
  url: string;
  category: 'hair' | 'beauty' | 'nails' | 'salon';
  alt: string;
}
