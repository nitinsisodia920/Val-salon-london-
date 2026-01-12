
import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { NAVIGATION, CONTACT_INFO, COLORS } from '../constants';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: string) => {
    const viewKey = view.replace('#', '') as View;
    onViewChange(viewKey);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || currentView !== 'home' ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button onClick={() => handleNavClick('home')} className="flex items-center gap-2 group">
          <Heart 
            className={`transition-colors duration-300 ${scrolled || currentView !== 'home' ? 'text-[#FF94B4]' : 'text-[#3D2B2B]'}`} 
            size={24}
            fill={currentView === 'home' && !scrolled ? 'none' : '#FF94B4'} 
          />
          <span className={`text-xl md:text-2xl font-serif font-bold tracking-tight transition-colors duration-300 ${scrolled || currentView !== 'home' ? 'text-[#3D2B2B]' : 'text-[#3D2B2B]'}`}>
            VAL SALON
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-2 lg:space-x-6 items-center">
          {NAVIGATION.map((item) => (
            <button 
              key={item.name} 
              onClick={() => handleNavClick(item.href)} 
              className={`text-[13px] lg:text-sm font-bold transition-all px-3 lg:px-4 py-2 rounded-full hover:bg-[#FFF0F5] ${currentView === item.href.replace('#', '') ? 'text-[#FF94B4] bg-[#FFF0F5]' : 'text-[#3D2B2B]'}`}
            >
              {item.name}
            </button>
          ))}
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="bg-[#3D2B2B] text-white px-5 lg:px-6 py-2.5 rounded-full text-xs lg:text-sm font-bold hover:bg-[#FF94B4] transition-all shadow-lg flex items-center gap-2 ml-4"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className={`md:hidden p-2 rounded-xl transition-colors ${isOpen ? 'bg-[#FFF0F5] text-[#FF94B4]' : 'text-[#3D2B2B]'}`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#3D2B2B]/20 backdrop-blur-sm z-[-1] transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>

      {/* Mobile Menu Panel */}
      <div className={`absolute top-full left-0 w-full bg-white shadow-2xl md:hidden overflow-hidden transition-all duration-500 ease-in-out origin-top ${isOpen ? 'max-h-[80vh] opacity-100 border-t border-[#FFF0F5]' : 'max-h-0 opacity-0'} rounded-b-[2rem]`}>
        <div className="p-6 flex flex-col space-y-2">
          {NAVIGATION.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className={`text-left text-lg font-serif font-bold p-4 rounded-2xl transition-colors ${currentView === item.href.replace('#', '') ? 'text-[#FF94B4] bg-[#FFF0F5]' : 'text-[#3D2B2B] hover:bg-gray-50'}`}
            >
              {item.name}
            </button>
          ))}
          <div className="pt-4 px-2">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="bg-[#FF94B4] text-white py-4 rounded-2xl text-center font-bold text-lg shadow-xl block active:scale-95 transition-transform"
            >
              Ring Us: {CONTACT_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
