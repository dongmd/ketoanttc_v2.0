import React from 'react';
import SectionTitle from './SectionTitle';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

const Testimonials: React.FC = () => {
  return (
    // BG: Blue-50 with Pattern
    <section id="testimonials" className="py-24 bg-blue-50 bg-grid-pattern scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          subtitle="Đánh giá khách hàng"
          title="Niềm tin được khẳng định"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-xl relative shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300">
              <Quote className="absolute top-8 right-8 text-slate-100 w-10 h-10" />
              <div className="flex gap-1 mb-6 text-orange-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              
              <p className="text-slate-600 mb-8 italic text-lg leading-relaxed">"{review.content}"</p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100" />
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{review.name}</h4>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;