import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'مجموعاتنا', href: '#collections' },
  { label: 'قصتنا', href: '#story' },
  { label: 'الحرفية', href: '#craftsmanship' },
  { label: 'تواصل معنا', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        isScrolled
          ? 'bg-noir-600/90 backdrop-blur-md border-b border-gold-400/10'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="القائمة الرئيسية"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <a href="#hero" className="flex flex-col items-center gap-0 group">
            <span className="text-gold-shimmer font-amiri text-2xl lg:text-3xl font-bold tracking-wide">
              دار الأصيل
            </span>
            <span className="font-cormorant text-[10px] lg:text-xs tracking-[0.35em] text-gold-400/60 uppercase">
              Dar Al Aseel
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-amiri text-sm text-cream-200/70 hover:text-gold-400 transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 right-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="btn-luxury px-6 py-2.5 font-amiri text-sm text-gold-400 inline-block"
            >
              اطلب الآن
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-gold-400 p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isMobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-noir-600/95 backdrop-blur-lg border-t border-gold-400/10 px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="font-amiri text-lg text-cream-200/80 hover:text-gold-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMobileOpen(false)}
            className="btn-luxury px-6 py-3 font-amiri text-center text-gold-400 mt-2"
          >
            اطلب الآن
          </a>
        </div>
      </div>
    </nav>
  );
};
