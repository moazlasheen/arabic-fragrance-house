import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Droplets, Leaf, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'مكونات طبيعية',
    titleEn: 'Natural Ingredients',
    description: 'نستخدم فقط المكونات الطبيعية الأصيلة من أفضل المصادر حول العالم',
  },
  {
    icon: Droplets,
    title: 'تقطير يدوي',
    titleEn: 'Hand Distilled',
    description: 'كل قطرة تمر بعملية تقطير يدوية دقيقة تحافظ على نقاء الرائحة',
  },
  {
    icon: Clock,
    title: 'تعتيق طويل',
    titleEn: 'Aged to Perfection',
    description: 'نعتّق عطورنا لسنوات في أوعية خاصة حتى تصل إلى ذروة نضجها',
  },
  {
    icon: Award,
    title: 'إصدارات محدودة',
    titleEn: 'Limited Editions',
    description: 'كل مجموعة تُنتج بكميات محدودة لضمان التفرد والجودة الاستثنائية',
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section id="craftsmanship" className="relative py-32 lg:py-40" aria-label="الحرفية">
      <div className="divider-gold w-full mb-32" />

      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,168,76,0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-20 lg:mb-28 transition-all duration-1000 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/50 block mb-4">
            The Art of Perfumery
          </span>
          <h2 className="font-amiri text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient leading-tight mb-6">
            فن صناعة العطور
          </h2>
          <p className="font-amiri text-base text-cream-200/50 max-w-lg mx-auto leading-relaxed">
            نجمع بين الحرفية التقليدية والابتكار المعاصر لنقدم لك تجربة عطرية لا مثيل لها
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold-400/10">
          {features.map((feature, index) => {
            const { ref, isVisible } = useScrollReveal(0.1);
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                ref={ref}
                className={`group bg-noir-600 p-8 lg:p-10 transition-all duration-700 hover:bg-noir-500/80 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 border border-gold-400/20 flex items-center justify-center mb-6 group-hover:border-gold-400/40 group-hover:bg-gold-400/5 transition-all duration-500">
                  <Icon size={20} className="text-gold-400/70 group-hover:text-gold-400 transition-colors duration-300" />
                </div>

                <h3 className="font-amiri text-xl font-bold text-cream-100 mb-1 group-hover:text-gold-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <span className="font-cormorant text-[10px] tracking-[0.3em] uppercase text-gold-400/30 block mb-4">
                  {feature.titleEn}
                </span>
                <p className="font-amiri text-sm text-cream-200/40 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Full-bleed image band */}
        <div className="mt-20 lg:mt-28 relative overflow-hidden h-64 md:h-80 lg:h-96">
          <img
            src="https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1260"
            alt="مكونات العطور الطبيعية"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-noir-600/60" />
          <div className="absolute inset-0 bg-gradient-to-l from-noir-600 via-transparent to-noir-600" />

          {/* Overlay text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="font-amiri text-3xl md:text-4xl lg:text-5xl font-bold text-gold-shimmer mb-3">
                ١٢٠+ تركيبة حصرية
              </div>
              <div className="font-amiri text-sm text-cream-200/50">
                كل تركيبة هي نتاج سنوات من البحث والتجريب
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
