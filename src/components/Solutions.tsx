
import React from 'react';
import SectionTitle from './SectionTitle';
import { Check, ShieldCheck } from 'lucide-react';
import { BENEFITS_DATA, COMPANY_INFO } from '../data';
import Button from './Button';

interface SolutionsProps {
  onOpenModal: () => void;
}

const Solutions: React.FC<SolutionsProps> = ({ onOpenModal }) => {
  return (
    // BG: Slate-900 (Dark Mode)
    <section id="solutions" className="py-24 bg-slate-900 scroll-mt-24 text-white relative overflow-hidden">
      
      {/* Overlay Pattern: White Dots/Grid with low opacity */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
            backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)', 
            backgroundSize: '24px 24px' 
        }}
      ></div>

      {/* Lighting Effect: Subtle radial gradient from top center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="order-2 lg:order-1 relative">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Professional Team" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/30 transition-all duration-500"></div>
                
                <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-orange-600 p-2 rounded-lg">
                            <ShieldCheck className="text-white w-6 h-6" />
                        </div>
                        <span className="font-bold text-white uppercase tracking-wider text-sm">Đối tác tin cậy</span>
                    </div>
                    <p className="font-bold text-2xl text-white leading-snug">
                        "Chúng tôi mang đến sự an tâm tuyệt đối cho doanh nghiệp của bạn."
                    </p>
                </div>
             </div>
             
             {/* Decorative element behind image */}
             <div className="absolute -z-10 top-10 -left-10 w-full h-full border-2 border-orange-500/30 rounded-2xl hidden lg:block"></div>
          </div>
          
          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <SectionTitle 
              align="left"
              subtitle={`Tại sao chọn ${COMPANY_INFO.brandName}`}
              title="Giải pháp tối ưu cho sự phát triển bền vững"
              light // Enable Dark Mode Text
            />
            <p className="text-slate-300 mb-10 text-lg leading-relaxed">
              Chúng tôi không chỉ làm dịch vụ kế toán, chúng tôi đóng vai trò là <span className="font-bold text-white">người cộng sự đắc lực</span>, giúp doanh nghiệp quản trị tài chính hiệu quả và an toàn tuyệt đối trước pháp luật.
            </p>

            <div className="grid sm:grid-cols-1 gap-5 mb-10">
              {BENEFITS_DATA.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  {/* Checkmark: Orange-500 */}
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center mt-1 group-hover:bg-orange-500 transition-colors duration-300">
                    <Check size={16} className="text-orange-500 group-hover:text-white transition-colors duration-300" strokeWidth={3} />
                  </div>
                  <span className="text-slate-200 font-medium group-hover:text-white transition-colors duration-300">{benefit}</span>
                </div>
              ))}
            </div>

            <Button variant="primary" className="shadow-orange-900/50 hover:shadow-orange-600/50" onClick={onOpenModal}>
                Nhận tư vấn miễn phí
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
