import React from 'react';
import SectionTitle from './SectionTitle';
import { SERVICES_DATA } from '../data';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onOpenModal: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenModal }) => {
  return (
    // BG: White with Pattern
    <section id="services" className="py-24 bg-white bg-grid-pattern scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          subtitle="Dịch vụ tiêu biểu"
          title="Hệ sinh thái dịch vụ toàn diện"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            // Card: White, Border Slate-200, Hover Orange-500
            <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group flex flex-col h-full relative">
              
              <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 text-slate-700 shadow-sm group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-sm flex-grow">
                {service.description}
              </p>
              
              <div className="pt-6 border-t border-slate-100 flex justify-between items-center mt-auto">
                <span className="text-orange-600 font-bold text-lg">{service.price}</span>
                <button 
                  onClick={onOpenModal} 
                  className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;