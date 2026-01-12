
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SectionHeader from './components/SectionHeader';
import AIConsultant from './components/AIConsultant';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Scissors, 
  Sparkles, 
  CheckCircle, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Star,
  Users,
  Layers,
  Heart,
  ArrowRight,
  ShieldCheck,
  Zap,
  Gem,
  Smile,
  Palette,
  Coffee,
  Sun
} from 'lucide-react';
import { CONTACT_INFO, TESTIMONIALS, GALLERY_IMAGES, FAQS, TEAM_MEMBERS, NAVIGATION, COLORS } from './constants';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView setView={setCurrentView} />;
      case 'about': return <AboutView />;
      case 'hair': return <HairServicesView setView={setCurrentView} />;
      case 'beauty': return <BeautyServicesView setView={setCurrentView} />;
      case 'pricing': return <PricingView setView={setCurrentView} />;
      case 'team': return <TeamView />;
      case 'gallery': return <GalleryView />;
      case 'faq': return <FAQView />;
      case 'contact': return <ContactView />;
      default: return <HomeView setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#FF94B4]/30 bg-[#FFF9FB] text-[#3D2B2B] overflow-x-hidden">
      <Navbar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>

      <footer className="bg-[#3D2B2B] text-white pt-16 md:pt-24 pb-12 rounded-t-[2rem] md:rounded-t-[3rem] mt-auto">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6 text-[#FF94B4]">VAL SALON</h2>
              <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                Mile End's sweetest spot for hair & beauty. We've been making East London sparkle since 2012 with love, care, and a touch of magic.
              </p>
              <div className="flex gap-4 mt-8">
                 <a href="#" className="bg-white/10 p-3 rounded-2xl text-white hover:bg-[#FF94B4] transition-all"><Instagram size={18} /></a>
                 <a href="#" className="bg-white/10 p-3 rounded-2xl text-white hover:bg-[#FF94B4] transition-all"><Facebook size={18} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-[#FF94B4]">Menu</h4>
              <ul className="space-y-3 text-sm font-medium">
                {NAVIGATION.map((item) => (
                  <li key={item.name}>
                    <button onClick={() => { setCurrentView(item.href.replace('#', '') as View); window.scrollTo(0,0); }} className="text-gray-400 hover:text-white transition-colors">
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-[#FF94B4]">Services</h4>
              <ul className="space-y-3 text-sm font-medium text-gray-400">
                <li><button onClick={() => setCurrentView('hair')} className="hover:text-white">Cute Cuts</button></li>
                <li><button onClick={() => setCurrentView('hair')} className="hover:text-white">Balayage Art</button></li>
                <li><button onClick={() => setCurrentView('beauty')} className="hover:text-white">Laser Glow</button></li>
                <li><button onClick={() => setCurrentView('beauty')} className="hover:text-white">Nail Party</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-[#FF94B4]">Contact</h4>
              <p className="text-sm text-gray-400 mb-4 leading-loose">{CONTACT_INFO.address}</p>
              <p className="text-sm font-bold text-white mb-2">{CONTACT_INFO.phone}</p>
              <p className="text-sm text-gray-500 italic">{CONTACT_INFO.hours}</p>
            </div>
          </div>
          <div className="border-t border-white/5 pt-12 text-center text-[10px] uppercase tracking-widest text-gray-500 font-bold">
            <span>© {new Date().getFullYear()} Val Salon London. Made with love for Mile End.</span>
          </div>
        </div>
      </footer>

      <AIConsultant />

      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
        <a href={`tel:${CONTACT_INFO.phone}`} className="bg-[#FF94B4] text-white flex items-center justify-center gap-3 py-4 rounded-3xl shadow-[0_15px_40px_rgba(255,148,180,0.5)] font-bold text-lg active:scale-95 transition-transform">
          <Heart size={20} fill="currentColor" /> Book Now
        </a>
      </div>
    </div>
  );
};

// --- Page Views ---

const HomeView: React.FC<{ setView: (v: View) => void }> = ({ setView }) => (
  <div className="animate-in fade-in duration-700 overflow-x-hidden">
    <header className="relative min-h-screen flex items-center overflow-hidden py-20 md:py-0">
      <div className="absolute inset-0 z-0 bg-[#FFF0F5]">
        <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-20" alt="Cute Salon" />
        <div className="absolute top-10 md:top-20 right-10 md:right-20 w-48 md:w-96 h-48 md:h-96 bg-[#FFD1DC] rounded-full blur-[60px] md:blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-10 md:bottom-20 left-10 md:left-20 w-40 md:w-80 h-40 md:h-80 bg-[#E6E6FA] rounded-full blur-[60px] md:blur-[100px] animate-pulse delay-700"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <Heart className="text-[#FF94B4]" size={20} md:size={24} fill="#FF94B4" />
            <span className="text-[#FF94B4] font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-[10px] md:text-xs">Mile End's Favorite Boutique</span>
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif mb-6 md:mb-8 leading-tight tracking-tight text-[#3D2B2B]">
            Sparkle at <br/>
            <span className="italic text-[#FF94B4]">Val Salon</span>
          </h1>
          <p className="text-lg md:text-2xl lg:text-3xl text-gray-600 mb-8 md:mb-12 max-w-xl leading-relaxed">
            Where expert hair styling meets a cute, welcoming vibe. We craft the look you have always dreamed of with love and a professional touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <button onClick={() => setView('contact')} className="bg-[#3D2B2B] text-white px-8 md:px-12 py-4 md:py-5 rounded-[1.5rem] md:rounded-[2rem] text-base md:text-lg font-bold hover:bg-[#FF94B4] transition-all shadow-xl hover:-translate-y-1 text-center">Book My Glow-Up</button>
            <button onClick={() => setView('hair')} className="bg-white border-2 border-[#3D2B2B] text-[#3D2B2B] px-8 md:px-12 py-4 md:py-5 rounded-[1.5rem] md:rounded-[2rem] text-base md:text-lg font-bold hover:bg-[#3D2B2B] hover:text-white transition-all text-center">See Services</button>
          </div>
        </div>
      </div>
    </header>

    <section className="py-16 md:py-32 bg-white rounded-t-[3rem] md:rounded-t-[5rem] -mt-12 md:-mt-20 relative z-20">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <div className="bg-[#FFF0F5] inline-block p-4 md:p-6 rounded-full text-[#FF94B4] mb-6 md:mb-8"><Smile size={32} md:size={48} /></div>
        <h2 className="text-2xl sm:text-4xl md:text-6xl font-serif mb-8 md:mb-12 italic text-[#3D2B2B] leading-snug">"Your beauty is our passion. We treat every strand and every skin ritual with absolute care."</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 md:mt-20">
           <CuteStat label="Happy Smiles" value="5000+" />
           <CuteStat label="Years of Love" value="12" />
           <CuteStat label="Sparkle Pros" value="8" />
           <CuteStat label="Pastel Looks" value="∞" />
        </div>
      </div>
    </section>

    <section className="py-16 md:py-32 bg-[#FFF9FB]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8">
            <span className="text-[#FF94B4] font-bold uppercase tracking-widest text-[10px] md:text-xs">Community First</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#3D2B2B] leading-tight">East London's <span className="text-[#FF94B4]">Boutique</span> Hub</h2>
            <p className="text-base md:text-lg text-gray-500 leading-relaxed">
              Serving the Mile End and Stepney Green community for over a decade, we have built more than just a salon; we have built a sanctuary. Our clients are our neighbors, and we treat every visit as a celebration of your unique beauty.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="bg-[#FF94B4]/20 p-2 rounded-lg text-[#FF94B4]"><Coffee size={18} /></div>
                <span className="font-bold text-sm">Complimentary Refreshments</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-[#FF94B4]/20 p-2 rounded-lg text-[#FF94B4]"><Sun size={18} /></div>
                <span className="font-bold text-sm">Bright, Airy & Modern Space</span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4 mt-8 lg:mt-0">
             <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400" className="rounded-2xl md:rounded-3xl h-48 md:h-64 w-full object-cover shadow-lg" alt="Interior 1" />
             <img src="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=400" className="rounded-2xl md:rounded-3xl h-48 md:h-64 w-full object-cover shadow-lg mt-4 md:mt-8" alt="Interior 2" />
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeader title="Why We're Special" subtitle="Small details that make a big difference for your experience." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <CuteFeature icon={<Users />} title="Kind Experts" text="Friendly, certified stylists who listen, care, and create hair that fits your life." bg="#FFF0F5" />
          <CuteFeature icon={<ShieldCheck />} title="Privacy Love" text="Thoughtful hijab-friendly private rooms for your complete comfort and peace." bg="#FDF2F2" />
          <CuteFeature icon={<Sparkles />} title="Sweet Shine" text="We use only premium professional products like L'Oréal and Olaplex for that perfect glow." bg="#E6E6FA" />
          <CuteFeature icon={<Heart />} title="Safe Space" text="A modern, clean, and welcoming boutique environment for everyone in East London." bg="#FFD1DC" />
        </div>
      </div>
    </section>
  </div>
);

const AboutView: React.FC = () => (
  <div className="animate-in fade-in duration-500 py-16 md:py-32 bg-[#FFF9FB]">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 md:mb-24">
         <span className="text-[#FF94B4] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Our Story</span>
         <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif mb-6 text-[#3D2B2B]">Making London <span className="italic text-[#FF94B4]">Pretty</span></h1>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="relative">
          <div className="absolute -inset-2 md:-inset-4 bg-[#FF94B4] rounded-[2rem] md:rounded-[4rem] rotate-3 opacity-10"></div>
          <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" className="rounded-[2rem] md:rounded-[4rem] shadow-2xl relative z-10 w-full" alt="Val Salon Story" />
        </div>
        <div className="space-y-6 md:space-y-8">
           <h2 className="text-3xl md:text-4xl font-serif text-[#3D2B2B]">Our Journey Since 2012</h2>
           <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
             Val Salon opened its doors with a single dream: to provide a boutique experience that combines high-end professionalism with a warm, neighborhood feel. Over the last 12 years, we have grown into one of Mile End's most trusted destinations for hair and beauty.
           </p>
           <p className="text-base md:text-lg text-gray-500 italic border-l-4 border-[#FF94B4] pl-4">
             "We don't just cut hair; we celebrate the person in the chair. Every transformation is a shared success." — Val, Founder
           </p>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 pt-4 md:pt-6">
              <AboutCuteItem title="Personal" text="Every visit begins with a bespoke consultation to understand your hair goals." />
              <AboutCuteItem title="Private" text="We offer dedicated private rooms for clients who require discretion and privacy." />
              <AboutCuteItem title="Quality" text="From the water we use to the products we apply, only the best makes the cut." />
              <AboutCuteItem title="Community" text="We are proud to be a local East London business serving a diverse community." />
           </div>
        </div>
      </div>

      <div className="mt-24 md:mt-40 bg-[#FFF0F5] p-8 md:p-16 rounded-[2rem] md:rounded-[4rem] text-center border-2 md:border-4 border-white">
         <h3 className="text-3xl md:text-4xl font-serif mb-8 italic text-[#3D2B2B]">Our Values</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <ValueCard icon={<Star />} title="Excellence" text="We never stop learning. Our team attends regular workshops on the latest techniques." />
            <ValueCard icon={<Heart />} title="Care" text="Your comfort is as important as your result. We strive to make every visit relaxing." />
            <ValueCard icon={<Gem />} title="Integrity" text="We only recommend services that will truly benefit your hair and skin health." />
         </div>
      </div>
    </div>
  </div>
);

const HairServicesView: React.FC<{ setView: (v: View) => void }> = ({ setView }) => (
  <div className="animate-in zoom-in-95 duration-500 py-16 md:py-32 bg-[#FFF9FB]">
    <div className="container mx-auto px-6 text-center mb-16 md:mb-24">
      <Heart className="text-[#FF94B4] mx-auto mb-6 animate-bounce" size={40} md:size={48} fill="#FF94B4" />
      <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif mb-6 md:mb-8 text-[#3D2B2B]">Hair <span className="text-[#FF94B4] italic">Magic</span></h1>
      <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">From routine trims to complete structural makeovers. We use professional artistry to bring your vision to life.</p>
    </div>

    <div className="container mx-auto px-6 space-y-16 md:space-y-24">
      {/* Category: Cut & Style */}
      <div className="bg-white p-8 md:p-16 lg:p-20 rounded-[2rem] md:rounded-[4rem] shadow-2xl border-2 md:border-4 border-[#FFF0F5] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 md:w-64 h-32 md:h-64 bg-[#FFF0F5] rounded-full -mr-10 md:-mr-20 -mt-10 md:-mt-20 group-hover:scale-110 transition-transform duration-700 opacity-50 md:opacity-100"></div>
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 relative z-10 items-center">
           <div className="space-y-6 text-left">
              <h2 className="text-3xl md:text-5xl font-serif text-[#3D2B2B]">Cuts & Precision Styling</h2>
              <p className="text-base md:text-lg text-gray-500 leading-relaxed">
                Our signature cuts are designed to suit your face shape and natural texture. We focus on styles that look great not just in the salon, but every single day.
              </p>
              <div className="space-y-3">
                 <ServiceBubble label="Women’s Precision Cut" price="£35+" color="#FFF0F5" />
                 <ServiceBubble label="Bouncy Blow-dry & Style" price="£25+" color="#FFF0F5" />
                 <ServiceBubble label="Special Occasion Up-do" price="£45+" color="#FFF0F5" />
                 <ServiceBubble label="Children's Styling" price="£15+" color="#FFF0F5" />
              </div>
              <button onClick={() => setView('contact')} className="bg-[#FF94B4] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-all w-full sm:w-auto">Book My Cut</button>
           </div>
           <div className="h-64 sm:h-80 md:h-[400px] w-full overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-xl">
            <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Cuts" />
           </div>
        </div>
      </div>

      {/* Category: Color */}
      <div className="bg-white p-8 md:p-16 lg:p-20 rounded-[2rem] md:rounded-[4rem] shadow-2xl border-2 md:border-4 border-[#E6E6FA] relative overflow-hidden group">
        <div className="absolute bottom-0 left-0 w-32 md:w-64 h-32 md:h-64 bg-[#E6E6FA] rounded-full -ml-10 md:-ml-20 -mb-10 md:-mb-20 group-hover:scale-110 transition-transform duration-700 opacity-50 md:opacity-100"></div>
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 relative z-10 items-center">
           <div className="h-64 sm:h-80 md:h-[400px] w-full overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-xl order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1632760436169-361074462947?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Color" />
           </div>
           <div className="order-1 lg:order-2 space-y-6 text-left">
              <h2 className="text-3xl md:text-5xl font-serif text-[#3D2B2B]">Dimensional Color</h2>
              <p className="text-base md:text-lg text-gray-500 leading-relaxed">
                We are experts in balayage, highlights, and full-color transformations. Using L'Oréal Professionnel and Olaplex, we ensure your color is vibrant while protecting your hair's health.
              </p>
              <div className="space-y-3">
                 <ServiceBubble label="Bespoke Balayage Art" price="£120+" color="#E6E6FA" />
                 <ServiceBubble label="Full Head Highlights" price="£95+" color="#E6E6FA" />
                 <ServiceBubble label="Pastel & Fashion Tones" price="£70+" color="#E6E6FA" />
                 <ServiceBubble label="Root Maintenance" price="£55+" color="#E6E6FA" />
              </div>
              <button onClick={() => setView('contact')} className="bg-[#3D2B2B] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-all w-full sm:w-auto">Get Colorful</button>
           </div>
        </div>
      </div>

      {/* Category: Smooth */}
      <div className="bg-white p-8 md:p-16 lg:p-20 rounded-[2rem] md:rounded-[4rem] shadow-2xl border-2 md:border-4 border-[#FFD1DC] relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-32 md:w-64 h-32 md:h-64 bg-[#FFD1DC] rounded-full -ml-10 md:-ml-20 -mt-10 md:-mt-20 group-hover:scale-110 transition-transform duration-700 opacity-50 md:opacity-100"></div>
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 relative z-10 items-center">
           <div className="space-y-6 text-left">
              <h2 className="text-3xl md:text-5xl font-serif text-[#3D2B2B]">Smooth & Long</h2>
              <p className="text-base md:text-lg text-gray-500 leading-relaxed">
                Say goodbye to frizz and hello to incredible volume. Our Keratin treatments and high-quality human hair extensions are the gold standard in East London.
              </p>
              <div className="space-y-3">
                 <ServiceBubble label="Brazilian Smoothing" price="£90+" color="#FFD1DC" />
                 <ServiceBubble label="Keratin Shine Ritual" price="£110+" color="#FFD1DC" />
                 <ServiceBubble label="Tape Extensions" price="Quote" color="#FFD1DC" />
                 <ServiceBubble label="Micro Ring Length" price="Quote" color="#FFD1DC" />
              </div>
              <button onClick={() => setView('contact')} className="bg-[#FF94B4] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-all w-full sm:w-auto">Book Consultation</button>
           </div>
           <div className="h-64 sm:h-80 md:h-[400px] w-full overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-xl">
            <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Extensions" />
           </div>
        </div>
      </div>
    </div>
  </div>
);

const BeautyServicesView: React.FC<{ setView: (v: View) => void }> = ({ setView }) => (
  <div className="animate-in fade-in duration-500 py-16 md:py-32 bg-[#FFF9FB]">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 md:mb-24">
         <span className="text-[#FF94B4] font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block text-center">Aesthetics & Care</span>
         <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif mb-6 md:mb-8 text-[#3D2B2B] text-center">Beauty <span className="text-[#FF94B4] italic">Rituals</span></h1>
         <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed text-center">Relax and rejuvenate. From advanced laser hair removal to artisan nails, we handle every detail with precision.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
        <BeautyCuteCard 
          title="Laser Hair Removal" 
          desc="Our advanced medical-grade laser system offers long-lasting hair reduction for all skin types. Safe, effective, and nearly painless." 
          img="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800"
          price="From £50"
        />
        <BeautyCuteCard 
          title="The Nail Party" 
          desc="Custom nail art, gel, and shellac that stays perfect for weeks. Treat your hands and feet to our luxury spa pedicures." 
          img="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800"
          price="From £25"
        />
        <BeautyCuteCard 
          title="Lashes & Brows" 
          desc="Perfectly framed eyes. We offer lash lifts, brow lamination, and HD shaping that highlights your natural beauty." 
          img="https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&q=80&w=800"
          price="From £40"
        />
        <BeautyCuteCard 
          title="Silky Waxing" 
          desc="Gentle but effective face and body waxing for all areas. We use premium waxes to ensure the most comfortable experience possible." 
          img="https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800"
          price="From £15"
        />
      </div>

      <div className="mt-16 md:mt-32 p-8 md:p-16 bg-white rounded-[2rem] md:rounded-[4rem] border-2 md:border-4 border-[#FFF0F5] shadow-xl">
         <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="space-y-6">
               <h3 className="text-3xl md:text-4xl font-serif text-[#3D2B2B]">Advanced Skin Glow</h3>
               <p className="text-base md:text-lg text-gray-500">
                  Our advanced facials and Cryolipolysis (fat freeze) treatments are designed for those looking for visible results. Using state-of-the-art technology, we help you achieve your skin and body goals in a safe, boutique setting.
               </p>
               <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-bold text-[#FF94B4]">
                    <Sparkles size={16} /> Fat Freeze & Cryo Sculpting
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold text-[#FF94B4]">
                    <Sparkles size={16} /> Deep Cleansing Glow Facials
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold text-[#FF94B4]">
                    <Sparkles size={16} /> Skin Tightening Rituals
                  </li>
               </ul>
               <button onClick={() => setView('contact')} className="bg-[#3D2B2B] text-white px-8 py-3 rounded-full font-bold hover:bg-[#FF94B4] transition-all w-full sm:w-auto">Skin Consultation</button>
            </div>
            <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600" className="rounded-2xl md:rounded-3xl shadow-lg w-full h-48 md:h-auto object-cover" alt="Advanced Tech" />
         </div>
      </div>
    </div>
  </div>
);

const PricingView: React.FC<{ setView: (v: View) => void }> = ({ setView }) => (
  <div className="py-16 md:py-32 bg-[#3D2B2B] text-white rounded-t-[2rem] md:rounded-t-[5rem]">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 md:mb-24">
         <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif mb-6 text-[#FF94B4] italic">Service Menu</h1>
         <p className="text-gray-400">Sweet prices for premium London quality. All rates are starting points.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
         <PriceList title="Hair Love" items={[
           { l: 'Cut & Blowdry', p: '£35+' },
           { l: 'Full Color Retouch', p: '£55+' },
           { l: 'Keratin Smoothing', p: '£90+' },
           { l: 'Bespoke Balayage', p: '£120+' },
           { l: 'Half Head Highlights', p: '£75+' },
           { l: 'Olaplex Treatment', p: '£25' },
           { l: 'Deep Moisture Mask', p: '£15' },
         ]} />
         <PriceList title="Beauty Bliss" items={[
           { l: 'Laser (Per Session)', p: '£50+' },
           { l: 'Lash Lift & Tint', p: '£40' },
           { l: 'Brow Lamination', p: '£45' },
           { l: 'Gel Manicure', p: '£25' },
           { l: 'Luxury Spa Pedicure', p: '£35' },
           { l: 'Full Body Wax', p: '£45+' },
           { l: 'Threading', p: '£8+' },
         ]} />
      </div>
      <div className="mt-16 md:mt-20 p-8 md:p-12 bg-white/5 rounded-[2rem] md:rounded-[3rem] text-center border border-white/10">
         <h4 className="text-2xl md:text-3xl font-serif text-[#FF94B4] mb-4">Value Glow-Up Package</h4>
         <p className="text-lg md:text-xl mb-8">Manicure, Lash Lift & Brow Shape — All for £80 (Save £15!)</p>
         <button onClick={() => setView('contact')} className="bg-[#FF94B4] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold hover:scale-105 transition-transform w-full sm:w-auto">Book My Glow-Up</button>
      </div>
      <p className="mt-8 md:mt-12 text-center text-[10px] md:text-xs text-gray-500 max-w-xl mx-auto italic leading-relaxed">
        *Final prices are determined by the complexity of the service and product usage, confirmed during your individual consultation.
      </p>
    </div>
  </div>
);

const GalleryView: React.FC = () => (
  <div className="py-16 md:py-32 bg-white">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 md:mb-24">
        <span className="text-[#FF94B4] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Visual Diary</span>
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif mb-6 text-[#3D2B2B]">The Val <span className="text-[#FF94B4]">Gallery</span></h1>
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">Snapshots of some of our favorite transformations and boutique salon moments.</p>
      </div>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-8 space-y-4 md:space-y-8">
        {GALLERY_IMAGES.map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-[1.5rem] md:rounded-[3rem] shadow-xl hover:-rotate-1 transition-transform cursor-pointer border border-[#FFF0F5]">
            <img src={img.url} alt={img.alt} className="w-full hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-[#FF94B4]/20 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
               <span className="bg-white/90 px-4 md:px-6 py-1 md:py-2 rounded-full font-bold text-[#FF94B4] shadow-lg mb-4 text-[10px] md:text-xs uppercase tracking-widest">{img.category}</span>
               <p className="text-white font-serif italic text-xl md:text-2xl drop-shadow-md">{img.alt}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 md:mt-20 text-center">
         <p className="text-gray-400 mb-4">Want more inspiration?</p>
         <a href="#" className="inline-flex items-center gap-3 font-bold text-[#FF94B4] hover:text-[#3D2B2B] transition-colors">
            Follow our Instagram @ValSalonUK <Instagram size={20} />
         </a>
      </div>
    </div>
  </div>
);

const TeamView: React.FC = () => (
  <div className="py-16 md:py-32 bg-[#FFF0F5] rounded-t-[2rem] md:rounded-t-[5rem]">
    <div className="container mx-auto px-6">
      <SectionHeader title="The Sparkle Squad" subtitle="Dedicated professionals ready to make you glow with heart and skill." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mt-16 md:mt-20">
        {TEAM_MEMBERS.map((member, i) => (
          <div key={i} className="bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[4rem] text-center shadow-sm hover:shadow-2xl transition-all duration-500 border-b-4 md:border-b-8 border-[#FF94B4]">
            <div className="mb-6 md:mb-8 mx-auto w-32 md:w-44 h-32 md:h-44 rounded-full overflow-hidden shadow-inner ring-4 ring-[#FFF0F5] group">
              <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-[#3D2B2B]">{member.name}</h3>
            <p className="text-[#FF94B4] font-bold text-[10px] uppercase tracking-widest mt-2">{member.role}</p>
            <p className="text-gray-500 text-sm mt-4 md:mt-6 leading-relaxed">{member.bio}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-16 md:mt-32 p-10 md:p-16 bg-[#3D2B2B] text-white rounded-[2rem] md:rounded-[4rem] shadow-2xl overflow-hidden relative">
         <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-[#FF94B4] rounded-full blur-[60px] md:blur-[100px] opacity-10"></div>
         <div className="relative z-10 text-center space-y-6 md:space-y-8">
            <h3 className="text-3xl md:text-4xl font-serif italic">Join the Magic?</h3>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
               We are always looking for passionate stylists, expert colorists, and beauty enthusiasts to join our growing boutique team.
            </p>
            <button className="bg-[#FF94B4] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold hover:bg-white hover:text-[#3D2B2B] transition-all shadow-lg w-full sm:w-auto">Work With Us</button>
         </div>
      </div>
    </div>
  </div>
);

const FAQView: React.FC = () => (
  <div className="py-16 md:py-32 bg-white">
    <div className="container mx-auto px-6 max-w-4xl">
      <div className="text-center mb-16 md:mb-24">
         <span className="text-[#FF94B4] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs mb-4 block">Help Center</span>
         <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif mb-6 text-[#3D2B2B]">Everything You Need to <span className="text-[#FF94B4] italic">Know</span></h1>
         <p className="text-lg md:text-xl text-gray-500 leading-relaxed">Common questions to help you prepare for your visit to our boutique salon.</p>
      </div>
      <div className="space-y-4 md:space-y-6">
        {FAQS.map((faq, i) => (
          <details key={i} className="group bg-[#FFF9FB] p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-[#FFF0F5] cursor-pointer">
            <summary className="list-none flex justify-between items-center font-bold text-lg md:text-xl text-[#3D2B2B]">
              {faq.question}
              <div className="bg-[#FF94B4] p-1.5 md:p-2 rounded-full text-white group-open:rotate-180 transition-transform">
                 <ChevronRight size={18} md:size={20} />
              </div>
            </summary>
            <div className="mt-4 md:mt-8 text-gray-600 leading-relaxed text-base md:text-lg border-t border-[#FF94B4]/10 pt-4 md:pt-8 animate-in slide-in-from-top-2">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  </div>
);

const ContactView: React.FC = () => (
  <div className="py-16 md:py-32 bg-[#FFF9FB] overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-12 gap-12 md:gap-24">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <h2 className="text-4xl md:text-8xl font-serif text-[#3D2B2B] mb-8 md:mb-12">Visit <span className="text-[#FF94B4]">Us</span></h2>
          <div className="space-y-8 md:space-y-12">
            <ContactCute icon={<MapPin size={24}/>} title="Find Our Boutique" val={CONTACT_INFO.address} />
            <ContactCute icon={<Phone size={24}/>} title="Call or WhatsApp" val={CONTACT_INFO.phone} />
            <ContactCute icon={<MessageCircle size={24}/>} title="Send an Email" val={CONTACT_INFO.email} />
            <ContactCute icon={<Clock size={24}/>} title="Opening Hours" val={CONTACT_INFO.hours} />
          </div>
          <div className="mt-12 md:mt-20 flex flex-col sm:flex-row gap-4">
             <a href={`https://wa.me/${CONTACT_INFO.phone.replace(/\s+/g, '')}`} className="flex-1 bg-[#25D366] text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform text-center">
                <MessageCircle size={20} /> WhatsApp Us
             </a>
             <a href={`tel:${CONTACT_INFO.phone}`} className="flex-1 bg-[#3D2B2B] text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform text-center">
                <Phone size={20} /> Call Us
             </a>
          </div>
        </div>
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="bg-white p-8 md:p-12 lg:p-16 rounded-[2rem] md:rounded-[4rem] shadow-2xl border-2 md:border-4 border-[#FFF0F5]">
           <h3 className="text-2xl md:text-3xl font-serif text-[#3D2B2B] mb-2 italic">Say Hello!</h3>
           <p className="text-gray-400 mb-8 md:mb-10 text-xs md:text-sm">Fill in the form below and our team will get back to you to confirm your booking.</p>
           <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div className="space-y-1">
                 <label className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-gray-400">Your Full Name</label>
                 <input type="text" placeholder="e.g. Sarah Jones" className="w-full bg-[#FFF9FB] border-none px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-[#FF94B4] text-sm md:text-base" />
              </div>
              <div className="space-y-1">
                 <label className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-gray-400">Contact Details</label>
                 <input type="text" placeholder="Phone or Email" className="w-full bg-[#FFF9FB] border-none px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-[#FF94B4] text-sm md:text-base" />
              </div>
              <div className="space-y-1">
                 <label className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-gray-400">What are we doing today?</label>
                 <div className="relative">
                  <select className="w-full bg-[#FFF9FB] border-none px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-[#FF94B4] appearance-none cursor-pointer text-sm md:text-base">
                    <option>Select a Service</option>
                    <option>Cute Haircut & Style</option>
                    <option>Glow-Up Balayage</option>
                    <option>Keratin Smoothing</option>
                    <option>Laser Hair Removal</option>
                    <option>The Nail Party</option>
                  </select>
                  <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-gray-300 pointer-events-none" size={16} />
                 </div>
              </div>
              <div className="space-y-1">
                 <label className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-gray-400">Message & Special Requests</label>
                 <textarea rows={3} md:rows={4} placeholder="Anything we should know? (e.g. Private room requested)" className="w-full bg-[#FFF9FB] border-none px-5 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-[#FF94B4] text-sm md:text-base"></textarea>
              </div>
              <button className="w-full bg-[#3D2B2B] text-white py-4 md:py-6 rounded-xl md:rounded-2xl font-bold text-lg md:text-xl hover:bg-[#FF94B4] transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95">
                 Send My Love <Heart size={18} md:size={20} fill="currentColor"/>
              </button>
           </form>
          </div>
        </div>
      </div>
      <div className="mt-16 md:mt-32 h-[350px] md:h-[500px] rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white">
        <iframe 
          src={CONTACT_INFO.mapsUrl}
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" title="Val Salon"
        ></iframe>
      </div>
    </div>
  </div>
);

// --- Cute Sub-Components ---

const ValueCard = ({ icon, title, text }: { icon: any, title: string, text: string }) => (
  <div className="space-y-4 px-4 md:px-0">
     <div className="text-[#FF94B4] mx-auto w-14 md:w-16 h-14 md:h-16 bg-white rounded-xl md:rounded-2xl shadow-sm flex items-center justify-center border border-[#FFF0F5] animate-bounce-slow">{icon}</div>
     <h4 className="text-xl md:text-2xl font-serif text-[#3D2B2B]">{title}</h4>
     <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{text}</p>
  </div>
);

const CuteStat = ({ label, value }: { label: string, value: string }) => (
  <div className="p-4 md:p-6">
     <p className="text-2xl md:text-4xl font-serif text-[#FF94B4] mb-1 md:mb-2">{value}</p>
     <p className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gray-400">{label}</p>
  </div>
);

const CuteFeature = ({ icon, title, text, bg }: { icon: any, title: string, text: string, bg: string }) => (
  <div className="p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 border-2 border-white hover:-translate-y-2" style={{ backgroundColor: bg }}>
    <div className="text-[#3D2B2B] mb-4 md:mb-6">{icon}</div>
    <h3 className="text-xl md:text-2xl font-serif mb-3 md:mb-4 text-[#3D2B2B]">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
  </div>
);

const AboutCuteItem = ({ title, text }: { title: string, text: string }) => (
  <div className="flex gap-4 p-4 md:p-5 rounded-2xl md:rounded-3xl bg-white shadow-sm border border-[#FFF0F5] hover:scale-105 transition-transform">
    <div className="text-[#FF94B4] mt-1 shrink-0"><Heart size={18} fill="#FF94B4" /></div>
    <div>
      <h4 className="font-bold text-[#3D2B2B] mb-1 text-sm md:text-base">{title}</h4>
      <p className="text-[10px] md:text-sm text-gray-500">{text}</p>
    </div>
  </div>
);

const ServiceBubble = ({ label, price, color = '#FFF0F5' }: { label: string, price: string, color?: string }) => (
  <div className="flex justify-between items-center p-3 md:p-4 rounded-xl md:rounded-2xl border border-white hover:shadow-md transition-shadow" style={{ backgroundColor: color }}>
     <span className="font-bold text-[#3D2B2B] text-xs md:text-sm">{label}</span>
     <span className="bg-white/50 px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-bold text-[#3D2B2B]">{price}</span>
  </div>
);

const BeautyCuteCard = ({ title, desc, img, price }: { title: string, desc: string, img: string, price: string }) => (
  <div className="group bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden border-2 border-[#FFF0F5] hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
    <div className="h-48 md:h-64 overflow-hidden relative shrink-0">
       <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={title} />
       <div className="absolute top-4 md:top-6 left-4 md:left-6 bg-white/95 px-3 md:px-4 py-1.5 md:py-2 rounded-xl md:rounded-2xl shadow-lg border border-[#FFF0F5]">
          <p className="text-[10px] md:text-xs font-bold text-[#FF94B4] uppercase tracking-widest">{price}</p>
       </div>
    </div>
    <div className="p-8 md:p-10 flex flex-col flex-grow">
      <h3 className="text-2xl md:text-3xl font-serif mb-4 md:mb-6 text-[#3D2B2B]">{title}</h3>
      <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 md:mb-8 flex-grow">{desc}</p>
      <button className="text-[#FF94B4] font-bold text-sm md:text-base flex items-center gap-2 hover:translate-x-1 transition-transform group-hover:text-[#3D2B2B]">
        Learn More <ChevronRight size={16} md:size={18} />
      </button>
    </div>
  </div>
);

const PriceList = ({ title, items }: { title: string, items: { l: string, p: string }[] }) => (
  <div className="space-y-6 md:space-y-10">
     <h3 className="text-2xl md:text-3xl font-serif text-[#FF94B4] italic border-b border-white/10 pb-3 md:pb-4">{title}</h3>
     <ul className="space-y-4 md:space-y-6">
        {items.map((it, i) => (
          <li key={i} className="flex justify-between items-end border-b border-white/5 pb-3 md:pb-4 group">
            <span className="text-lg md:text-2xl group-hover:text-[#FF94B4] transition-colors leading-tight pr-4">{it.l}</span>
            <span className="text-[#FF94B4] font-bold tracking-widest text-sm md:text-base shrink-0 mb-0.5">{it.p}</span>
          </li>
        ))}
     </ul>
  </div>
);

const ContactCute = ({ icon, title, val }: { icon: any, title: string, val: string }) => (
  <div className="flex gap-6 md:gap-8 items-center group">
    <div className="bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl text-[#FF94B4] shadow-xl ring-2 md:ring-4 ring-[#FFF0F5] group-hover:scale-110 transition-transform shrink-0">{icon}</div>
    <div className="min-w-0">
      <h4 className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-0.5 md:mb-1">{title}</h4>
      <p className="text-lg md:text-xl font-medium text-[#3D2B2B] truncate leading-tight">{val}</p>
    </div>
  </div>
);

export default App;
