
import React, { useState } from 'react';
import Button from './Button';
import { Phone, Mail, MapPin, CheckCircle, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { ZALO_QR_BASE64 } from '../assets/zalo_qr';
import { isValidPhone, isValidEmail, formatPhoneNumber } from '../utils/validate';

const ContactForm: React.FC = () => {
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
    
    // BƯỚC 1: Validate dữ liệu bằng utils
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

    // Chuẩn bị dữ liệu
    const payload = {
        Name: formData.name,
        Phone: formData.phone,
        Email: formData.email,
        Time: new Date().toLocaleString('vi-VN')
    };

    // BƯỚC 3: Gửi ngầm (Background Submission)
    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).catch(err => console.error("Background sending error:", err));

    // BƯỚC 4: Phản hồi ngay lập tức cho người dùng
    setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true); 
    }, 600); 
  };

  return (
    <section id="contact" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Info Side (Dark) */}
          <div className="lg:w-5/12 p-10 lg:p-14 flex flex-col justify-between text-white bg-slate-900 relative overflow-hidden">
             {/* Decor */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -mr-16 -mt-16"></div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">Liên hệ tư vấn</h3>
              <p className="text-slate-300 mb-10 text-lg">
                Đừng ngần ngại liên hệ với chúng tôi để nhận được giải pháp tối ưu nhất cho doanh nghiệp của bạn.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                    <Phone size={22} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Hotline tư vấn</p>
                    <p className="text-xl font-bold text-white">{COMPANY_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                    <Mail size={22} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Email hỗ trợ</p>
                    <p className="text-lg font-bold text-white">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10">
                    <MapPin size={22} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Văn phòng chính</p>
                    <p className="text-base font-medium text-white leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side (White) */}
          <div className="lg:w-7/12 p-10 lg:p-14 bg-white">
            {isSuccess ? (
                // SUCCESS STATE (Zalo Join)
                <div className="flex flex-col items-center text-center justify-center h-full animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle className="text-green-600 w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-slate-900">Đăng ký thành công!</h3>
                    <p className="text-slate-600 mb-2 max-w-md text-base">
                        Hệ thống đã ghi nhận thông tin. Hãy tham gia nhóm Zalo hỗ trợ riêng để nhận tư vấn ngay lập tức.
                    </p>
                    
                    {/* QR Code */}
                    <img 
                      src={ZALO_QR_BASE64} 
                      alt="Zalo QR Code" 
                      className="w-40 h-40 mx-auto my-4 border-2 border-gray-200 rounded-lg shadow-sm"
                    />
                    
                    <a href={ZALO_GROUP_URL} target="_blank" rel="noreferrer" className="w-full max-w-xs">
                        <Button fullWidth className="bg-blue-600 hover:bg-blue-700 shadow-blue-600/30 px-8 py-3 text-lg">
                            Tham gia Nhóm Zalo Ngay <ArrowRight className="ml-2" />
                        </Button>
                    </a>
                </div>
            ) : (
                // FORM STATE
                <>
                    <h3 className="text-2xl font-bold mb-6 text-slate-900">Gửi yêu cầu báo giá</h3>
                    {/* noValidate tắt validate mặc định của trình duyệt để dùng custom UI */}
                    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Họ và tên *</label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${
                                    errors.name ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-slate-200'
                                }`}
                                placeholder="Nhập họ tên" 
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                                    <AlertCircle size={14} /> {errors.name}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Số điện thoại *</label>
                            <input 
                                type="tel" 
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${
                                    errors.phone ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-slate-200'
                                }`}
                                placeholder="Nhập số điện thoại"
                                maxLength={10} 
                            />
                            {errors.phone && (
                                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                                    <AlertCircle size={14} /> {errors.phone}
                                </p>
                            )}
                        </div>
                        
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email *</label>
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${
                                    errors.email ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-slate-200'
                                }`}
                                placeholder="Nhập địa chỉ email" 
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                                    <AlertCircle size={14} /> {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="pt-2">
                            <Button 
                                type="submit" 
                                className="w-full md:w-auto flex items-center justify-center gap-2"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : null}
                                {isSubmitting ? 'Đang xử lý...' : 'Gửi Thông Tin Ngay'}
                            </Button>
                        </div>
                    </form>
                </>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
