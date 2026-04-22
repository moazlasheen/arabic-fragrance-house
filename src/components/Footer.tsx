import React from 'react';
import { Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative pt-20 pb-10" role="contentinfo">
      <div className="divider-gold w-full mb-20" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <span className="text-gold-shimmer font-amiri text-3xl font-bold">دار الأصيل</span>
              <div className="font-cormorant text-[10px] tracking-[0.35em] text-gold-400/40 uppercase mt-1">
                Dar Al Aseel — Est. 1967
              </div>
            </div>
            <p className="font-amiri text-sm text-cream-200/40 leading-relaxed max-w-xs">
              من قلب الجزيرة العربية، نصنع عطوراً تروي حكايات الأصالة والفخامة منذ أكثر من خمسة عقود
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-amiri text-sm text-gold-400 mb-6">روابط سريعة</h3>
            <div className="space-y-3">
              {['مجموعاتنا', 'قصتنا', 'الحرفية', 'المتجر', 'تواصل معنا'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block font-amiri text-sm text-cream-200/40 hover:text-gold-400 transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-amiri text-sm text-gold-400 mb-6">النشرة البريدية</h3>
            <p className="font-amiri text-sm text-cream-200/40 mb-4">
              اشترك ليصلك كل جديد عن إصداراتنا الحصرية
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 bg-transparent border border-gold-400/15 border-l-0 px-4 py-3 font-amiri text-sm text-cream-200/80 placeholder:text-cream-200/20 focus:border-gold-400/30 focus:outline-none"
                dir="ltr"
              />
              <button className="bg-gold-400/10 border border-gold-400/15 px-5 py-3 text-gold-400 hover:bg-gold-400/20 transition-colors duration-300">
                <span className="font-amiri text-sm">اشترك</span>
              </button>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-8">
              {[Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-gold-400/15 flex items-center justify-center hover:bg-gold-400/10 hover:border-gold-400/30 transition-all duration-300"
                  aria-label="Social media"
                >
                  <Icon size={16} className="text-gold-400/60" />
                </a>
              ))}
              {/* Snapchat-like icon using text */}
              <a
                href="#"
                className="w-10 h-10 border border-gold-400/15 flex items-center justify-center hover:bg-gold-400/10 hover:border-gold-400/30 transition-all duration-300"
                aria-label="Snapchat"
              >
                <span className="text-gold-400/60 text-xs font-bold">SC</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider-gold w-full mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-amiri text-xs text-cream-200/25">
            © ٢٠٢٥ دار الأصيل. جميع الحقوق محفوظة
          </div>
          <div className="flex gap-6">
            {['سياسة الخصوصية', 'الشروط والأحكام'].map((link) => (
              <a
                key={link}
                href="#"
                className="font-amiri text-xs text-cream-200/25 hover:text-gold-400/60 transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
