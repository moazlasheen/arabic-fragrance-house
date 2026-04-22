import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Star, ChevronRight, ChevronLeft } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'الأميرة نورة آل سعود',
    role: 'عاشقة العطور الفاخرة',
    text: 'عطر عود ملكي من دار الأصيل هو رفيقي في كل مناسبة. رائحة تجعلني أشعر بالثقة والأناقة في كل لحظة.',
    rating: 5,
  },
  {
    id: 2,
    name: 'خالد المنصوري',
    role: 'رجل أعمال — دبي',
    text: 'لم أجد عطراً يضاهي ليل الصحراء في عمقه وثباته. إنه ليس مجرد عطر، بل هو بيان عن الذوق الرفيع.',
    rating: 5,
  },
  {
    id: 3,
    name: 'سارة الحربي',
    role: 'مؤثرة في عالم الجمال',
    text: 'دار الأصيل يقدم تجربة عطرية لا تُنسى. من التغليف الفاخر إلى الرائحة الاستثنائية، كل تفصيل يعكس الإتقان.',
    rating: 5,
  },
];

export const TestimonialsSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-32 lg:py-40" aria-label="آراء العملاء">
      <div className="divider-gold w-full mb-32" />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 lg:px-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="text-center mb-16">
          <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/50 block mb-4">
            Testimonials
          </span>
          <h2 className="font-amiri text-4xl md:text-5xl font-bold text-gold-gradient">
            ماذا يقول عملاؤنا
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <div className="gold-border-glow bg-noir-500/30 p-10 md:p-16 text-center">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                <Star key={i} size={16} className="text-gold-400 fill-gold-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-amiri text-xl md:text-2xl text-cream-200/70 leading-[1.9] mb-10 max-w-2xl mx-auto">
              "{testimonials[activeIndex].text}"
            </blockquote>

            {/* Author */}
            <div>
              <div className="font-amiri text-lg text-gold-400 font-bold">
                {testimonials[activeIndex].name}
              </div>
              <div className="font-amiri text-sm text-cream-200/40 mt-1">
                {testimonials[activeIndex].role}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 border border-gold-400/20 flex items-center justify-center hover:bg-gold-400/10 hover:border-gold-400/40 transition-all duration-300"
              aria-label="الشهادة السابقة"
            >
              <ChevronRight size={18} className="text-gold-400" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'bg-gold-400 w-6' : 'bg-gold-400/20'
                  }`}
                  aria-label={`الشهادة ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 border border-gold-400/20 flex items-center justify-center hover:bg-gold-400/10 hover:border-gold-400/40 transition-all duration-300"
              aria-label="الشهادة التالية"
            >
              <ChevronLeft size={18} className="text-gold-400" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
