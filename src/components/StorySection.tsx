import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useParallax } from '../hooks/useParallax';

export const StorySection: React.FC = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.1);
  const offset = useParallax(0.15);

  return (
    <section id="story" className="relative py-32 lg:py-40 overflow-hidden" aria-label="قصتنا">
      <div className="divider-gold w-full mb-32" />

      {/* Large background Arabic text */}
      <div
        className="absolute top-20 right-0 font-amiri text-[200px] md:text-[300px] lg:text-[400px] font-bold text-gold-400/[0.02] leading-none select-none pointer-events-none"
        style={{ transform: `translateY(${offset}px)` }}
        aria-hidden="true"
      >
        أصالة
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Image Column */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/6620851/pexels-photo-6620851.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="حرفي يصنع العطور التقليدية"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-600/80 via-transparent to-noir-600/20" />
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-8 -left-8 lg:-left-12 bg-noir-500/90 backdrop-blur-sm border border-gold-400/15 p-6 max-w-[200px]">
                <div className="font-amiri text-3xl font-bold text-gold-400 mb-1">١٩٦٧</div>
                <div className="font-amiri text-xs text-cream-200/50">
                  عام التأسيس في الرياض
                </div>
              </div>

              {/* Gold corner accents */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-gold-400/20" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-gold-400/20" />
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 lg:pr-12">
            <div
              className={`transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/50 block mb-4">
                Our Heritage
              </span>
              <h2 className="font-amiri text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient leading-tight mb-8">
                حكاية عطر
                <br />
                <span className="text-cream-200/80">تمتد عبر الزمن</span>
              </h2>
            </div>

            <div
              className={`space-y-6 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <p className="font-amiri text-lg text-cream-200/60 leading-[1.9]">
                بدأت رحلتنا في أزقة الرياض القديمة، حيث كان جدنا الشيخ عبدالله
                يمزج أجود أنواع العود والعنبر في دكانه الصغير. كان يؤمن أن العطر
                ليس مجرد رائحة، بل هو هوية وذاكرة وإرث.
              </p>
              <p className="font-amiri text-lg text-cream-200/60 leading-[1.9]">
                اليوم، وبعد أكثر من خمسة عقود، نحمل هذا الإرث بكل فخر. نسافر إلى
                غابات كمبوديا وأدغال الهند بحثاً عن أندر أنواع العود، ونستخلص
                الورد الطائفي في موسمه من حقول الطائف.
              </p>

              {/* Signature line */}
              <div className="flex items-center gap-6 pt-8">
                <div className="w-20 h-px bg-gold-400/30" />
                <div>
                  <div className="font-amiri text-lg text-gold-400">عبدالله الأصيل</div>
                  <div className="font-cormorant text-xs tracking-widest uppercase text-cream-200/30">
                    Founder & Master Perfumer
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
