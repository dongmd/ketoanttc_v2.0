import React from 'react';
import SectionTitle from './SectionTitle';
import { PAIN_POINTS_DATA } from '../data';

const PainPoints: React.FC = () => {
  return (
    // Added bg-grid-pattern
    <section id="pain-points" className="py-24 bg-blue-50 bg-grid-pattern scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          subtitle="Thực trạng chung"
          title="Doanh nghiệp bạn đang gặp khó khăn?"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PAIN_POINTS_DATA.map((item, index) => (
            // Card: White BG, Rounded-XL, Updated Hover Effects
            <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-lg border-2 border-transparent hover:border-orange-500 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
            >
              
              {/* Icon: Orange-600 on Orange-100 */}
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;