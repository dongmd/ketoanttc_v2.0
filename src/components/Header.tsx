
import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Button from './Button';
import { COMPANY_INFO, NAV_LINKS } from '../data';
import { LOGO_BASE64 } from '../assets/logo';

interface HeaderProps {
  onOpenModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Safe Scroll Handler: Prevents crashes if ID is missing
  const scrollToSection = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault(); // Stop default anchor behavior
    
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.warn("Không tìm thấy section:", id);
    }
    
    // Close mobile menu after clicking
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm transition-all duration-300 h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <div className="flex items-center h-full flex-shrink-0">
            <a 
              href="#home" 
              className="flex items-center" 
              onClick={(e) => scrollToSection(e, '#home')}
            >
              <img 
                  src={LOGO_BASE64} 
                  alt={COMPANY_INFO.brandName} 
                  className="h-14 w-auto object-contain mr-2"
              />
              <span className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                {COMPANY_INFO.brandName}
              </span>
            </a>
          </div>

          {/* Desktop Nav - Optimized for single line layout */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium uppercase tracking-wide text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg px-3 py-2 transition-all whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
             {/* Phone Number: Hidden on Laptop (md/lg), Visible only on XL screens */}
             <div className="hidden xl:flex items-center gap-2 font-bold text-slate-900 whitespace-nowrap">
                <Phone size={18} className="text-orange-600" />
                <span>{COMPANY_INFO.phone}</span>
             </div>
             <Button 
                variant="primary"
                className="px-5 py-2 text-sm shadow-none hover:shadow-lg whitespace-nowrap"
                onClick={onOpenModal}
             >
                Tư vấn ngay
             </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 animate-in slide-in-from-top-5">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block px-4 py-3 text-base font-bold text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg uppercase"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-100 mt-4 px-4">
               <a href={`tel:${COMPANY_INFO.phone.replace(/\./g, '')}`} className="flex items-center justify-center gap-2 text-slate-900 font-bold mb-4 text-lg">
                  <Phone size={20} className="text-orange-600" /> {COMPANY_INFO.phone}
               </a>
               <Button fullWidth onClick={onOpenModal}>
                  Đăng ký tư vấn
               </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
