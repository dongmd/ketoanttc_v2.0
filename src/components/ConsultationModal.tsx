
import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import Button from './Button';
import { ZALO_QR_BASE64 } from '../assets/zalo_qr';
import { isValidPhone, isValidEmail, formatPhoneNumber } from '../utils/validate';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  
  // State lưu lỗi
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw_HLAn-PzmMRdN4vqZ3WszMyEQ4K3ss9FzvJuHDwN70RkPSxlP2WPgBT78NF1Xivhd/exec";
  const ZALO_GROUP_URL = "https://zalo.me/g/typodf451";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // 1. Xóa lỗi ngay khi người dùng bắt đầu sửa lại
    if (errors[name as keyof typeof errors]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // 2. Xử lý riêng cho ô Phone: Gọi utility để xóa chữ, chỉ giữ số
    if (name === 'phone') {
        const numericValue = formatPhoneNumber(value);
        setFormData(prev => ({ ...prev, [name]: numericValue }));
        return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // BƯỚC 1: Validate dữ liệu
    const newErrors = { name: '', phone: '', email: '' };
    let hasError = false;

    // Kiểm tra Họ tên
    if (!formData.name.trim()) {
        newErrors.name = 'Vui lòng nhập họ tên.';
        hasError = true;
    }

    // Kiểm tra Số điện thoại
    if (!isValidPhone(formData.phone)) {
        newErrors.phone = 'Số điện thoại không hợp lệ (cần 10 số, bắt đầu 03,05,07,08,09).';
        hasError = true;
    }

    // Kiểm tra Email
    if (!isValidEmail(formData.email)) {
        newErrors.email = 'Email sai định dạng (ví dụ: abc@gmail.com).';
        hasError = true;
    }

    // Nếu có lỗi, cập nhật state và DỪNG LẠI (return)
    if (hasError) {
        setErrors(newErrors);
        return; 
    }

    // BƯỚC 2: Bắt đầu trạng thái gửi (UI)
    setIsSubmitting(true);

    const payload = { 
        Name: formData.name, 
        Phone: formData.phone, 
        Email: formData.email, 
        Time: new Date().toLocaleString('vi-VN') 
    };

    // BƯỚC 3: Gửi ngầm (Fire and forget)
    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).catch(err => console.error("Background sending error:", err));
      
    // BƯỚC 4: Phản hồi UI ngay lập tức
    setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
    }, 600); 
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className={`p-6 flex justify-between items-center text-white ${isSuccess ? 'bg-green-600' : 'bg-brand-700'}`}>
          <h3 className="text-xl font-bold">
            {isSuccess ? 'Đăng ký thành công!' : 'Đăng ký tư vấn miễn phí'}
          </h3>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {isSuccess ? (
            // --- SUCCESS STATE (ZALO) ---
            <div className="flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              
              <h4 className="text-2xl font-bold text-slate-900 mb-2">Cảm ơn bạn!</h4>
              <p className="text-slate-600 mb-2 leading-relaxed text-sm">
                Hệ thống đã ghi nhận thông tin. Hãy tham gia nhóm Zalo hỗ trợ riêng để nhận tư vấn ngay lập tức.
              </p>

              {/* QR Code */}
              <img 
                  src={ZALO_QR_BASE64} 
                  alt="Zalo QR Code" 
                  className="w-40 h-40 mx-auto my-4 border-2 border-gray-200 rounded-lg shadow-sm"
              />

              <a 
                href={ZALO_GROUP_URL} 
                target="_blank" 
                rel="noreferrer"
                className="w-full"
              >
                <Button fullWidth className="bg-blue-600 hover:bg-blue-700 shadow-blue-600/30 text-lg py-3">
                   Tham gia Nhóm Zalo Ngay <ArrowRight size={20} className="ml-2" />
                </Button>
              </a>
            </div>
          ) : (
            // --- FORM STATE ---
            <>
              <p className="text-gray-600 mb-6 text-sm">
                Vui lòng điền đầy đủ thông tin bên dưới. Chuyên viên của chúng tôi sẽ liên hệ lại trong vòng 15 phút.
              </p>

              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:bg-white outline-none transition-colors ${
                        errors.name ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200'
                    }`}
                    placeholder="Nguyễn Văn A" 
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.name}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:bg-white outline-none transition-colors ${
                        errors.phone ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200'
                    }`}
                    placeholder="0912..."
                    maxLength={10}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:bg-white outline-none transition-colors ${
                        errors.email ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200'
                    }`}
                    placeholder="example@gmail.com" 
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.email}
                    </p>
                  )}
                </div>

                <Button 
                  fullWidth 
                  type="submit" 
                  disabled={isSubmitting}
                  className="mt-4 font-bold text-lg py-3 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Đang xử lý...
                    </>
                  ) : (
                    'Gửi Đăng Ký'
                  )}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;
