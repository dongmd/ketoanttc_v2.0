
import React from 'react';
import { 
  AlertTriangle, TrendingDown, Gavel, FileWarning, 
  Calculator, FileText, Building2, Users2, PieChart, ShieldCheck 
} from 'lucide-react';
import { CompanyInfo, NavLink, PainPointItem, ServiceItem, ProcessStepItem, TestimonialItem, CommitmentItem } from './types';

// --- THÔNG TIN CÔNG TY ---
export const COMPANY_INFO: CompanyInfo = {
  name: "Công ty TNHH Kế toán TTC",
  brandName: "Kế toán TTC",
  phone: "0906.215.668",
  consultantHotline: "0912.345.678",
  email: "congtyketoanttc@gmail.com",
  address: "491/1 Trường Chinh, Phường Tân Bình, Thành phố Hồ Chí Minh"
};

// --- MENU ĐIỀU HƯỚNG ---
export const NAV_LINKS: NavLink[] = [
  { name: 'Vấn đề', href: '#pain-points' },
  { name: 'Lợi ích', href: '#solutions' },
  { name: 'Dịch vụ', href: '#services' },
  { name: 'Cam kết', href: '#commitment' },
  { name: 'Quy trình', href: '#process' },
  { name: 'Đánh giá', href: '#testimonials' },
  { name: 'Liên hệ', href: '#contact' },
];

// --- DỮ LIỆU PHẦN VẤN ĐỀ (PAIN POINTS) ---
export const PAIN_POINTS_DATA: PainPointItem[] = [
  {
    icon: <AlertTriangle size={40} />,
    title: "Rủi ro pháp lý cao",
    desc: "Luật thuế thay đổi liên tục, doanh nghiệp dễ mắc sai sót dẫn đến bị phạt nặng hoặc truy thu thuế không đáng có."
  },
  {
    icon: <TrendingDown size={40} />,
    title: "Chi phí vận hành lớn",
    desc: "Chi phí thuê kế toán trưởng và phần mềm kế toán chuyên dụng rất cao, gây áp lực cho doanh nghiệp vừa và nhỏ."
  },
  {
    icon: <FileWarning size={40} />,
    title: "Số liệu thiếu chính xác",
    desc: "Hệ thống sổ sách không rõ ràng, lộn xộn khiến chủ doanh nghiệp không nắm bắt được tình hình tài chính thực tế."
  },
  {
    icon: <Gavel size={40} />,
    title: "Nhân sự không ổn định",
    desc: "Nhân sự kế toán nghỉ việc đột xuất, bàn giao không đầy đủ gây gián đoạn công việc và thất lạc chứng từ."
  }
];

// --- DỮ LIỆU DỊCH VỤ ---
export const SERVICES_DATA: ServiceItem[] = [
  {
    icon: <Calculator className="w-8 h-8" />,
    title: "Kế toán thuế trọn gói",
    description: "Thực hiện kê khai, báo cáo thuế hàng tháng/quý/năm. Đảm bảo tính chính xác và nộp đúng hạn.",
    price: "Từ 500.000đ/tháng"
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Báo cáo tài chính",
    description: "Lập BCTC cuối năm, soát xét sổ sách, chứng từ, hoàn thiện hệ thống sổ sách kế toán.",
    price: "Báo giá theo hồ sơ"
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Thành lập doanh nghiệp",
    description: "Tư vấn thủ tục pháp lý, đăng ký kinh doanh, khắc dấu, chữ ký số và hóa đơn điện tử.",
    price: "Trọn gói 1.500.000đ"
  },
  {
    icon: <Users2 className="w-8 h-8" />,
    title: "Kế toán trưởng & Lao động",
    description: "Cung cấp nhân sự kế toán trưởng, quản lý hồ sơ lao động, BHXH, BHYT cho nhân viên.",
    price: "Thỏa thuận"
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Quyết toán & Giải trình",
    description: "Đại diện doanh nghiệp làm việc với cơ quan thuế, giải trình số liệu khi có thanh tra.",
    price: "Theo vụ việc"
  },
  {
    icon: <PieChart className="w-8 h-8" />,
    title: "Tư vấn thuế chuyên sâu",
    description: "Tư vấn chiến lược thuế, rà soát rủi ro và tối ưu hóa chi phí thuế hợp pháp.",
    price: "Miễn phí sơ bộ"
  }
];

// --- DỮ LIỆU QUY TRÌNH ---
export const PROCESS_DATA: ProcessStepItem[] = [
  {
    num: "01",
    title: "Tiếp nhận thông tin",
    desc: "Chúng tôi lắng nghe nhu cầu và tình hình thực tế của doanh nghiệp để tư vấn gói dịch vụ phù hợp."
  },
  {
    num: "02",
    title: "Ký kết hợp đồng",
    desc: "Thống nhất các điều khoản, phạm vi công việc và trách nhiệm của hai bên bằng văn bản pháp lý."
  },
  {
    num: "03",
    title: "Thực hiện nghiệp vụ",
    desc: "Tiến hành nhận chứng từ, xử lý sổ sách, lập báo cáo và gửi cho khách hàng xem xét trước khi nộp."
  },
  {
    num: "04",
    title: "Bàn giao & Lưu trữ",
    desc: "Bàn giao lại toàn bộ hồ sơ, chứng từ đã hoàn thiện và hướng dẫn lưu trữ an toàn."
  }
];

// --- DỮ LIỆU ĐÁNH GIÁ KHÁCH HÀNG ---
export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    name: "Anh Trần Văn Minh",
    role: "Giám đốc - Công ty XD Hưng Thịnh",
    content: "Từ khi sử dụng dịch vụ của Kế toán TTC, tôi hoàn toàn yên tâm về vấn đề sổ sách. Đội ngũ hỗ trợ rất nhiệt tình, giải quyết vấn đề nhanh gọn.",
    avatar: "https://picsum.photos/id/1005/100/100"
  },
  {
    name: "Chị Lê Thị Lan",
    role: "CEO - Thời trang Lana",
    content: "Dịch vụ chuyên nghiệp, chi phí hợp lý. Tôi đặc biệt ấn tượng với sự tận tâm của các bạn, luôn nhắc nhở doanh nghiệp về các hạn nộp thuế để tránh bị phạt.",
    avatar: "https://picsum.photos/id/338/100/100"
  },
  {
    name: "Anh Nguyễn Quốc Tuấn",
    role: "Founder - TechStart",
    content: "Kế toán TTC hỗ trợ tôi từ những ngày đầu thành lập doanh nghiệp. Các thủ tục pháp lý được giải quyết êm đẹp giúp tôi tập trung hoàn toàn vào sản phẩm.",
    avatar: "https://picsum.photos/id/64/100/100"
  }
];

// --- DỮ LIỆU LỢI ÍCH (SOLUTIONS) ---
export const BENEFITS_DATA: string[] = [
  "Tiết kiệm đến 60% chi phí so với thuê nhân sự trực tiếp.",
  "Đội ngũ chuyên gia trên 10 năm kinh nghiệm xử lý hồ sơ.",
  "Chịu trách nhiệm 100% về số liệu và hồ sơ báo cáo.",
  "Cập nhật nhanh chóng các thông tư, nghị định mới nhất.",
  "Tư vấn tối ưu chi phí thuế hợp pháp cho doanh nghiệp.",
  "Hỗ trợ giải trình với cơ quan thuế khi có thanh tra."
];

// --- DỮ LIỆU CAM KẾT ---
export const COMMITMENT_DATA: CommitmentItem[] = [
  {
    id: "01",
    title: "ĐẢM BẢO TIẾN ĐỘ",
    content: "Triển khai công việc đúng theo tiến độ, chất lượng theo các điều khoản đã được thỏa thuận cụ thể trong hợp đồng."
  },
  {
    id: "02",
    title: "CAM KẾT TRÁCH NHIỆM",
    content: "Chịu trách nhiệm và chi trả mọi chi phí trong trường hợp có sai sót xảy ra thuộc về Kế Toán TTC."
  },
  {
    id: "03",
    title: "BẢO MẬT TUYỆT ĐỐI",
    content: "Bảo mật tất cả thông tin của doanh nghiệp trên hệ thống kế toán lưu trữ an toàn của chúng tôi."
  }
];
