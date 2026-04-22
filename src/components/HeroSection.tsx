import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useParallax } from '../hooks/useParallax';

export const HeroSection: React.FC = () => {
  const offset = useParallax(0.3);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="القسم الرئيسي"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Velvet dark gradient */}
        <div className="absolute inset-0 velvet-gradient" />

        {/* Radial gold glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)',
            transform: `translate(-50%, calc(-50% + ${offset * 0.2}px))`,
          }}
        />

        {/* Decorative diagonal lines */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              rgba(201,168,76,0.3) 40px,
              rgba(201,168,76,0.3) 41px
            )`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-screen py-32">
          {/* Text Content */}
          <div className="flex flex-col items-start gap-8 order-2 lg:order-1">
            {/* Arabic calligraphy headline */}
            <div
              className={`transition-all duration-1000 delay-300 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/60 mb-4 block">
                Since 1967 — Riyadh
              </span>
              <h1 className="font-amiri text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.15] text-gold-gradient">
                عبق
                <br />
                الأصالة
              </h1>
            </div>

            <div
              className={`transition-all duration-1000 delay-500 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <p className="font-amiri text-lg md:text-xl text-cream-200/60 max-w-md leading-relaxed">
                من قلب الجزيرة العربية، نصنع عطوراً تروي حكايات العود والعنبر
                بأنامل حرفيين توارثوا السر جيلاً بعد جيل
              </p>
            </div>

            <div
              className={`flex flex-wrap gap-4 transition-all duration-1000 delay-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <a
                href="#collections"
                className="btn-luxury px-8 py-3.5 font-amiri text-base text-gold-400 inline-flex items-center gap-3"
              >
                <span>اكتشف المجموعات</span>
                <span className="w-8 h-px bg-gold-400/40" />
              </a>
              <a
                href="#story"
                className="px-8 py-3.5 font-amiri text-base text-cream-200/50 hover:text-cream-200/80 transition-colors duration-300"
              >
                قصتنا
              </a>
            </div>

            {/* Stats */}
            <div
              className={`flex gap-12 mt-8 transition-all duration-1000 delay-[900ms] ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {[
                { number: '٥٧', label: 'عاماً من الإبداع' },
                { number: '١٢٠+', label: 'تركيبة حصرية' },
                { number: '١٨', label: 'دولة حول العالم' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-amiri text-2xl md:text-3xl font-bold text-gold-400">
                    {stat.number}
                  </div>
                  <div className="font-amiri text-xs text-cream-200/40 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottle Visual */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            <div
              className={`transition-all duration-[1500ms] delay-500 ${
                loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              {/* Glow ring behind bottle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full border border-gold-400/10 animate-pulse-gold" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 md:w-[420px] md:h-[420px] rounded-full border border-gold-400/5" />

              {/* Rotating bottle container */}
              <div className="relative w-64 h-80 md:w-80 md:h-[420px] animate-float">
                <img
                  src="https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="عطر دار الأصيل الفاخر"
                  className="w-full h-full object-cover rounded-sm bottle-shadow"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                  }}
                />
                {/* Gold reflection overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gold-400/5 via-transparent to-gold-400/10 rounded-sm pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in">
        <span className="font-amiri text-xs text-gold-400/40">اكتشف المزيد</span>
        <ChevronDown size={18} className="text-gold-400/40 animate-bounce" />
      </div>
    </section>
  );
};
