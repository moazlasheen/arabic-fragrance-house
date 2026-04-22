import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowLeft } from 'lucide-react';

interface Perfume {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  price: string;
  notes: string[];
  image: string;
}

const perfumes: Perfume[] = [
  {
    id: 1,
    name: 'عود ملكي',
    nameEn: 'Oud Malaki',
    description: 'عود كمبودي نادر ممزوج بالعنبر الأبيض والمسك، يمنحك حضوراً ملكياً لا يُنسى',
    price: '٢,٤٠٠',
    notes: ['عود كمبودي', 'عنبر أبيض', 'مسك'],
    image: 'https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    name: 'ليل الصحراء',
    nameEn: 'Desert Night',
    description: 'رائحة الليالي العربية الساحرة، مزيج من الورد الطائفي والصندل مع لمسة من الزعفران',
    price: '١,٨٠٠',
    notes: ['ورد طائفي', 'صندل', 'زعفران'],
    image: 'https://images.pexels.com/photos/755992/pexels-photo-755992.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    name: 'سحر الشرق',
    nameEn: 'Eastern Spell',
    description: 'تركيبة شرقية غامضة من العود الهندي والبخور مع نفحات الفانيليا الدافئة',
    price: '٢,١٠٠',
    notes: ['عود هندي', 'بخور', 'فانيليا'],
    image: 'https://images.pexels.com/photos/1961795/pexels-photo-1961795.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 4,
    name: 'نسمة العنبر',
    nameEn: 'Amber Breeze',
    description: 'عنبر بحري أصيل يلتقي بالعود الماليزي في تناغم يأسر الحواس',
    price: '١,٩٥٠',
    notes: ['عنبر بحري', 'عود ماليزي', 'دهن الورد'],
    image: 'https://images.pexels.com/photos/3910071/pexels-photo-3910071.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const CollectionsSection: React.FC = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="collections" className="relative py-32 lg:py-40" aria-label="مجموعاتنا">
      {/* Section divider */}
      <div className="divider-gold w-full mb-32" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div
          ref={titleRef}
          className={`mb-20 lg:mb-28 transition-all duration-1000 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/50 block mb-4">
                Our Collections
              </span>
              <h2 className="font-amiri text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient leading-tight">
                مجموعات حصرية
              </h2>
            </div>
            <p className="font-amiri text-base text-cream-200/50 max-w-sm leading-relaxed">
              كل عطر قصة فريدة، مصنوعة بعناية من أندر المكونات الطبيعية في العالم
            </p>
          </div>
        </div>

        {/* Perfume Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {perfumes.map((perfume, index) => {
            const { ref, isVisible } = useScrollReveal(0.1);
            return (
              <div
                key={perfume.id}
                ref={ref}
                className={`group relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredId(perfume.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative overflow-hidden gold-border-glow bg-noir-500/50 transition-all duration-500 group-hover:border-gold-400/30">
                  {/* Image */}
                  <div className="relative h-72 md:h-80 overflow-hidden">
                    <img
                      src={perfume.image}
                      alt={perfume.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-noir-600 via-noir-600/60 to-transparent" />

                    {/* Price badge */}
                    <div className="absolute top-6 left-6 bg-noir-600/80 backdrop-blur-sm border border-gold-400/20 px-4 py-2">
                      <span className="font-amiri text-sm text-gold-400">{perfume.price} ر.س</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-amiri text-2xl font-bold text-cream-100 group-hover:text-gold-400 transition-colors duration-300">
                          {perfume.name}
                        </h3>
                        <span className="font-cormorant text-xs tracking-[0.3em] uppercase text-gold-400/40">
                          {perfume.nameEn}
                        </span>
                      </div>
                      <div
                        className={`w-10 h-10 border border-gold-400/20 flex items-center justify-center transition-all duration-300 ${
                          hoveredId === perfume.id
                            ? 'bg-gold-400/10 border-gold-400/40'
                            : ''
                        }`}
                      >
                        <ArrowLeft
                          size={16}
                          className={`text-gold-400 transition-transform duration-300 ${
                            hoveredId === perfume.id ? '-translate-x-1' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <p className="font-amiri text-sm text-cream-200/50 leading-relaxed mb-6">
                      {perfume.description}
                    </p>

                    {/* Notes */}
                    <div className="flex flex-wrap gap-2">
                      {perfume.notes.map((note) => (
                        <span
                          key={note}
                          className="font-amiri text-xs px-3 py-1.5 border border-gold-400/10 text-gold-400/60 bg-gold-400/5"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All */}
        <div className="flex justify-center mt-16">
          <a
            href="#"
            className="btn-luxury px-10 py-4 font-amiri text-base text-gold-400 inline-flex items-center gap-4"
          >
            <span>عرض جميع المجموعات</span>
            <span className="w-10 h-px bg-gold-400/30" />
          </a>
        </div>
      </div>
    </section>
  );
};
