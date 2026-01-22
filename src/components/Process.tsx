
import React from 'react';
import SectionTitle from './SectionTitle';
import { PROCESS_DATA } from '../data';
import { ArrowRight, ArrowDown } from 'lucide-react';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden scroll-mt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          subtitle="Quy trình làm việc"
          title="Đơn giản - Minh bạch - Hiệu quả"
        />

        <div className="relative mt-12">
          {/* Connector Line (Desktop Horizontal) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-orange-300 z-0"></div>
          
          {/* Connector Line (Mobile Vertical) */}
          {/* Runs down the center, connecting circles. Starts at top circle center, ends at bottom circle center approx. */}
          <div className="lg:hidden absolute top-10 bottom-20 left-1/2 w-0.5 border-l-2 border-dashed border-orange-300 -translate-x-1/2 z-0"></div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
            {PROCESS_DATA.map((step, index) => (
              <div key={index} className="flex-1 relative z-10 group">
                <div className="flex flex-col items-center text-center">
                  
                  {/* Step Indicator (Circle) */}
                  <div className="relative mb-6">
                     <div className="w-20 h-20 rounded-full bg-orange-100 border-4 border-white shadow-lg flex items-center justify-center relative z-10 transition-all duration-500 group-hover:bg-orange-600 group-hover:scale-110 group-hover:shadow-orange-300/50">
                        <span className="text-2xl font-extrabold text-orange-600 group-hover:text-white transition-colors duration-300">
                           {step.num}
                        </span>
                     </div>
                  </div>

                  {/* Content Card */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 h-full w-full flex flex-col items-center relative overflow-hidden">
                    
                    {/* Decorative Arrow Tip on Card Top */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-slate-100"></div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {step.desc}
                    </p>

                    {/* Desktop Navigation Arrow (Horizontal) */}
                    {index < PROCESS_DATA.length - 1 && (
                      <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 z-20 text-orange-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500">
                         <ArrowRight size={24} />
                      </div>
                    )}

                    {/* Mobile Navigation Arrow (Vertical) */}
                    {index < PROCESS_DATA.length - 1 && (
                        <div className="lg:hidden absolute bottom-2 left-1/2 -translate-x-1/2 z-20 text-orange-200 opacity-0 group-hover:opacity-100 group-hover:translate-y-1 transition-all duration-500">
                            <ArrowDown size={20} />
                        </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
