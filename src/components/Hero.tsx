
import React from 'react';
import Button from './Button';
import { UserCheck, CheckCircle2 } from 'lucide-react';
import { GIRL_IMAGE_BASE64 } from '../assets/images';

// 🔒 LOCKED LOGIC: KEEP BASE64 IMAGE.
const heroImageSrc = GIRL_IMAGE_BASE64;

interface HeroProps {
  onOpenModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    // Changed padding to pt-28 (112px) to accommodate fixed header (80px) with optimal spacing.
    // Increased padding-bottom to pb-40 to push the Stats section down and create breathing room.
    <section id="home" className="relative pt-28 pb-40 overflow-hidden bg-gradient-to-b from-blue-50 to-white min-h-[700px] flex items-center">
      
      {/* Background Pattern Layer - Covers entire section */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center h-full">
          
          {/* Left Content - Animated Fade In Up */}
          <div className="lg:col-span-7 space-y-8 relative z-20 flex flex-col items-center lg:items-start text-center lg:text-left animate-fade-in-up">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 text-orange-700 font-semibold text-sm shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                Giải pháp Kế toán 4.0 cho Doanh nghiệp
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
              Dịch Vụ Kế Toán Thuế <br />
              <span className="text-orange-600">Trọn Gói & Chuyên Nghiệp</span>
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              Giảm thiểu 99% rủi ro pháp lý, tiết kiệm 80% chi phí nhân sự. Đồng hành cùng sự phát triển bền vững của doanh nghiệp bạn.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium text-slate-700">
                <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-orange-600" /> <span>Cam kết bảo mật</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-orange-600" /> <span>Chịu trách nhiệm 100%</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-orange-600" /> <span>Hỗ trợ 24/7</span>
                </div>
            </div>
            
            <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button onClick={onOpenModal} className="w-full sm:w-auto text-lg px-8 py-4">
                <UserCheck size={20} className="mr-2" />
                Đăng Ký Tư Vấn
              </Button>
              <Button variant="outline" onClick={onOpenModal} className="w-full sm:w-auto text-lg px-8 py-4 bg-white/80 backdrop-blur-sm">
                Xem Bảng Giá
              </Button>
            </div>
          </div>

          {/* Right Image - Animated Slide In Right */}
          <div className="flex lg:flex lg:col-span-5 w-full lg:w-auto h-64 lg:h-full items-end justify-center relative z-10 pointer-events-none mt-8 lg:mt-0 lg:min-h-[500px]">
             
             {/* 1. Hiệu ứng Tỏa sáng (Glow Effect) phía sau */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-orange-200 to-yellow-100 rounded-full blur-[80px] opacity-50 -z-10"></div>
             
             <img 
              src={heroImageSrc} 
              alt="Chuyên viên tư vấn TTC" 
              className="relative lg:absolute bottom-0 lg:right-0 w-auto h-full lg:h-[115%] object-contain drop-shadow-2xl animate-slide-in-right"
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
