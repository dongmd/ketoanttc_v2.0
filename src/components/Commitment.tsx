
import React from 'react';
import { COMMITMENT_DATA } from '../data';
import SectionTitle from './SectionTitle';
import { ShieldCheck, Clock, Lock } from 'lucide-react';

const Commitment: React.FC = () => {
  
  // Helper to get specific icon for each commitment ID based on logic
  const getIcon = (id: string) => {
    switch (id) {
        case "01": return <Clock size={32} />;       // Đảm bảo tiến độ
        case "02": return <ShieldCheck size={32} />; // Trách nhiệm
        case "03": return <Lock size={32} />;        // Bảo mật
        default: return <ShieldCheck size={32} />;
    }
  };

  return (
    <section id="commitment" className="py-24 bg-white relative overflow-hidden scroll-mt-24">
      {/* Background Decor - Minimal */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          subtitle="Giá trị cốt lõi"
          title="Cam kết vững chắc từ TTC"
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {COMMITMENT_DATA.map((item, index) => (
            <div 
                key={index} 
                className="bg-gradient-to-b from-white to-orange-50 p-8 rounded-xl shadow-lg border-t-4 border-orange-500 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group flex flex-col relative overflow-hidden border-x border-b border-slate-100"
            >
               {/* Background Glow Effect on Hover (Lighter) */}
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-orange-200 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>

               {/* Header: Icon + Number */}
               <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-orange-100 flex items-center justify-center text-orange-500 shadow-sm group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
                    {getIcon(item.id)}
                  </div>
                  
                  <span className="text-6xl font-extrabold text-orange-200 opacity-50 select-none group-hover:text-orange-300 group-hover:opacity-100 transition-all duration-500">
                    {item.id}
                  </span>
               </div>
               
               {/* Content */}
               <div className="relative z-10">
                   <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                     {item.title}
                   </h4>
                   <p className="text-slate-600 leading-relaxed text-sm group-hover:text-slate-700">
                     {item.content}
                   </p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Commitment;
