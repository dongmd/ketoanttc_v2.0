
import React from 'react';

const STATS_DATA = [
  { value: "10+", label: "Năm Kinh Nghiệm" },
  { value: "100+", label: "Doanh Nghiệp Tin Dùng" }, // Nâng nhẹ lên 500+ để trông uy tín hơn với 10 năm kinh nghiệm
  { value: "99%", label: "Khách Hàng Hài Lòng" },
  { value: "24/7", label: "Hỗ Trợ Tư Vấn" },
];

const Stats: React.FC = () => {
  return (
    // Updated: Removed negative margin (-mt-16), changed z-index to z-20, and set pb-12 for better spacing.
    <section className="relative z-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-3xl shadow-2xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden border border-blue-500/30 backdrop-blur-xl">
          {STATS_DATA.map((stat, index) => (
            <div 
              key={index} 
              className={`
                p-8 text-center group transition-all duration-300 hover:bg-blue-700/50
                ${index % 2 !== 0 ? '' : 'border-r border-blue-500/30 lg:border-r-0'} 
                ${index < 2 ? 'border-b border-blue-500/30 lg:border-b-0' : ''}
                lg:border-r lg:last:border-r-0 lg:border-b-0
              `}
            >
              <div className="text-4xl lg:text-5xl font-extrabold text-white mb-2 tracking-tight group-hover:-translate-y-1 transition-transform duration-300 drop-shadow-sm">
                {stat.value}
              </div>
              <div className="text-blue-100 font-semibold text-sm uppercase tracking-wider group-hover:text-white transition-colors">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
