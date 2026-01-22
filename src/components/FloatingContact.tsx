import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data';

// Link Zalo Group từ ContactForm
const ZALO_URL = "https://zalo.me/g/typodf451";

const FloatingContact: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-4 items-center">
      
      {/* Nút Zalo - Màu xanh */}
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noreferrer"
        className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-blue-600 rounded-full text-white shadow-lg shadow-blue-600/40 hover:scale-110 transition-transform duration-300"
        aria-label="Chat Zalo"
      >
        {/* Tooltip trên PC */}
        <span className="absolute right-full mr-3 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden md:block">
          Chat Zalo
        </span>
        
        {/* Notification badge giả lập để thu hút */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] items-center justify-center text-white font-bold">1</span>
        </span>

        <MessageCircle size={24} className="md:w-7 md:h-7" />
        <span className="absolute -bottom-5 text-[10px] font-bold text-slate-600 bg-white/80 px-1 rounded shadow-sm md:hidden">Zalo</span>
      </a>

      {/* Nút Gọi - Màu đỏ - Hiệu ứng Rung (Ping + Pulse) */}
      <a
        href={`tel:${COMPANY_INFO.phone.replace(/\./g, '')}`}
        className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-red-600 rounded-full text-white shadow-lg shadow-red-600/40 hover:scale-110 transition-transform duration-300"
        aria-label="Gọi ngay"
      >
        {/* Vòng tròn lan tỏa (Ping effect) */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping"></span>
        
        {/* Tooltip trên PC */}
        <span className="absolute right-full mr-3 bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden md:block">
          Gọi ngay: {COMPANY_INFO.phone}
        </span>

        {/* Icon rung nhẹ */}
        <Phone size={24} className="relative z-10 animate-pulse md:w-7 md:h-7" />
      </a>

    </div>
  );
};

export default FloatingContact;