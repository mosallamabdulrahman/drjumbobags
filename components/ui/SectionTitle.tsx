
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  titleColor?: string;
  centered?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, titleColor, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className={`text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 inline-block relative ${titleColor || ''}`}>
        {title}
        <span className="absolute -bottom-4 right-0 w-16 h-1.5 bg-[#145D31] rounded-full"></span>
      </h2>
      {subtitle && <p className="text-gray-500 text-lg mt-6 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
