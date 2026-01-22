import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, align = 'center', light = false }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'} relative z-10`}>
      {subtitle && (
        <div className={`inline-block px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-3 ${
          light ? 'bg-white/10 text-orange-400' : 'bg-orange-50 text-orange-600'
        }`}>
          {subtitle}
        </div>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 ${
        light ? 'text-white' : 'text-slate-900'
      }`}>
        {title}
      </h2>
      <div className={`h-1.5 w-20 rounded-full bg-orange-600 ${
        align === 'center' ? 'mx-auto' : ''
      }`}></div>
    </div>
  );
};

export default SectionTitle;