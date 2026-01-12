
import { FAQItem, GalleryImage, Testimonial } from './types';

export const COLORS = {
  rose: '#FF94B4', // Playful Pink
  softRose: '#FFF0F5', // Lavender Blush
  cream: '#FFF9FB', // Fresh White
  charcoal: '#3D2B2B', // Dark Cocoa (High Contrast Text)
  lavender: '#E6E6FA', // Soft Lavender
  accent: '#FFD1DC', // Pastel Pink
};

export const CONTACT_INFO = {
  phone: '+44 7738 612323',
  email: 'valritzsalon@gmail.com',
  address: '164 Mile End Road, London E1 4LJ, UK',
  hours: 'Monday – Saturday: 10:00 AM – 7:00 PM',
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.477435123985!2d-0.0468300233816568!3d51.52281897181652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761d3da3e1b7f3%3A0xc06883e38c92a543!2s164%20Mile%20End%20Rd%2C%20Stepney%20Green%2C%20London%20E1%204LJ%2C%20UK!5e0!3m2!1sen!2sus!4v1715421234567!5m2!1sen!2sus'
};

export const NAVIGATION = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Hair', href: '#hair' },
  { name: 'Beauty', href: '#beauty' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Team', href: '#team' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'FAQs', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export const TEAM_MEMBERS = [
  { name: 'Val', role: 'Creative Director', bio: 'The visionary heart behind Val Salon. With over 15 years in high-end styling, Val specializes in precision cutting and life-changing smoothing treatments.', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=400' },
  { name: 'Sophia', role: 'Senior Colorist', bio: 'A master of dimensional color. Whether it is a subtle sun-kissed balayage or a bold pastel transformation, Sophia creates hair that turns heads.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400' },
  { name: 'Layla', role: 'Skin Specialist', bio: 'Layla is our advanced aesthetics expert. Her medical-grade laser techniques and bespoke facials are the secret to that famous Val Salon glow.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400' },
  { name: 'Maya', role: 'Lead Nail Artist', bio: 'An artist at heart, Maya specializes in intricate hand-painted nail art and high-quality shellac that lasts for weeks.', image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=400' },
  { name: 'Zara', role: 'Beauty Therapist', bio: 'Expert in threading, lash lifts, and the perfect brow shape. Zara ensures every detail of your beauty ritual is performed with absolute care.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', author: 'Sarah J.', text: 'Absolutely adorable salon! My balayage is perfect and the staff is so sweet. I felt like a princess from the moment I walked in.', rating: 5 },
  { id: '2', author: 'Emma W.', text: 'The best keratin treatment in London. Professional but with such a warm, cute vibe. My hair has never felt this healthy.', rating: 5 },
  { id: '3', author: 'Nadia K.', text: 'The private hijab-friendly rooms are so thoughtful and peaceful. Everything is clean, pretty, and perfect. Highly recommended!', rating: 5 },
  { id: '4', author: 'Chloe T.', text: 'Maya did my nails for my wedding and they were stunning! I got so many compliments. This place is a gem in Mile End.', rating: 5 },
];

export const FAQS: FAQItem[] = [
  { question: 'Do I need an appointment?', answer: 'Yes please! We love to give you our full attention, so booking ahead is best. We do take walk-ins if we have a gap, but it is better to be safe!' },
  { question: 'Do you offer consultations?', answer: 'Of course! We offer a free 15-minute chat to make sure we get your look exactly right. This is highly recommended for color and extensions.' },
  { question: 'Are private rooms available?', answer: 'Yes! We have lovely hijab-friendly private rooms for your comfort and peace of mind. Just let us know when booking.' },
  { question: 'What products do you use?', answer: 'Only the best! We use L\'Oréal Professionnel, Olaplex, and high-quality medical-grade skin care for that perfect finish.' },
  { question: 'Can I book for bridal?', answer: 'We would be honored! We offer complete bridal suites for hair, nails, and makeup. Contact us for a custom quote and trial sessions.' },
  { question: 'What is your cancellation policy?', answer: 'We kindly ask for 24 hours notice for any cancellations. This helps us offer the slot to someone else on our waiting list!' },
  { question: 'Do you offer gift vouchers?', answer: 'Yes, we do! They make the perfect gift for birthdays or special surprises. You can pick them up in-salon or via phone.' },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800', category: 'hair', alt: 'Bespoke Balayage' },
  { url: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800', category: 'hair', alt: 'Professional Styling' },
  { url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800', category: 'beauty', alt: 'Glowy Facial Results' },
  { url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800', category: 'nails', alt: 'Pastel Gel Art' },
  { url: 'https://images.unsplash.com/photo-1632760436169-361074462947?auto=format&fit=crop&q=80&w=800', category: 'hair', alt: 'Silky Extensions' },
  { url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800', category: 'salon', alt: 'Our Boutique Interior' },
  { url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800', category: 'beauty', alt: 'Advanced Skin Tech' },
  { url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800', category: 'beauty', alt: 'Smooth Skin Results' },
];
