import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center text-white font-bold text-xs">TTC</div>
              <span className="text-xl font-bold text-white">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-6">
              Đơn vị cung cấp giải pháp kế toán, thuế và tư vấn doanh nghiệp hàng đầu. Chúng tôi cam kết mang lại sự an tâm và giá trị thực cho khách hàng.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Dịch vụ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Kế toán trọn gói</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Báo cáo tài chính</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Thành lập doanh nghiệp</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Quyết toán thuế</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Bảo hiểm xã hội</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Tin tức & Sự kiện</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Liên hệ</a></li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for Trust & Growth.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;