
import React from 'react';
import { Heart } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, centered = true }) => {
  return (
    <div className={`mb-10 md:mb-16 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif mb-4 md:mb-6 leading-tight text-[#3D2B2B]">{title}</h2>
      {subtitle && <p className="text-sm md:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">{subtitle}</p>}
      <div className={`flex items-center gap-4 mt-6 md:mt-8 ${centered ? 'justify-center' : 'justify-start'}`}>
        <div className="h-0.5 w-8 md:w-12 bg-[#FFD1DC]"></div>
        <Heart size={16} md:size={20} className="text-[#FF94B4]" fill="#FF94B4" />
        <div className="h-0.5 w-8 md:w-12 bg-[#FFD1DC]"></div>
      </div>
    </div>
  );
};

export default SectionHeader;
