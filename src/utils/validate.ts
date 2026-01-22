// File: src/utils/validate.ts

// 1. Kiểm tra số điện thoại (Phải là số VN, bắt đầu bằng 0, đủ 10 số)
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/;
  return phoneRegex.test(phone) && phone.length === 10;
};

// 2. Kiểm tra Email (Phải có @, có dấu chấm, không chứa ký tự lạ)
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 3. Hàm làm sạch số điện thoại (Chỉ giữ lại số, xóa chữ)
export const formatPhoneNumber = (value: string): string => {
  return value.replace(/\D/g, ''); // \D là "không phải số"
};