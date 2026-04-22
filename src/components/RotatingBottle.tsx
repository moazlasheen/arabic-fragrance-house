import React, { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const RotatingBottle: React.FC = () => {
  const { ref, isVisible } = useScrollReveal(0.2);
  const [rotation, setRotation] = useState(0);
  const animRef = useRef<number>();

  useEffect(() => {
    if (!isVisible) return;

    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      setRotation((prev) => (prev + delta * 18) % 360);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isVisible]);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" aria-label="العطر المميز">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`flex flex-col items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/50 block mb-4">
            Signature Piece
          </span>
          <h2 className="font-amiri text-3xl md:text-4xl font-bold text-gold-gradient text-center mb-16">
            القطعة المميزة
          </h2>

          {/* 3D Rotating Bottle Simulation */}
          <div className="relative w-72 h-96 md:w-80 md:h-[440px]">
            {/* Glow base */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-4 bg-gold-400/10 rounded-full blur-xl" />

            {/* Rotating container */}
            <div
              className="relative w-full h-full"
              style={{
                perspective: '1000px',
              }}
            >
              <div
                className="w-full h-full relative"
                style={{
                  transform: `rotateY(${rotation}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.05s linear',
                }}
              >
                {/* Front face */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                  }}
                >
                  <img
                    src="https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="عطر دار الأصيل المميز - الوجه الأمامي"
                    className="w-full h-full object-cover bottle-shadow"
                    style={{
                      clipPath: 'polygon(20% 0%, 80% 0%, 85% 100%, 15% 100%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-gold-400/10 via-transparent to-noir-600/30 pointer-events-none" />
                </div>

                {/* Back face */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <img
                    src="https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="عطر دار الأصيل المميز - الوجه الخلفي"
                    className="w-full h-full object-cover bottle-shadow"
                    style={{
                      clipPath: 'polygon(20% 0%, 80% 0%, 85% 100%, 15% 100%)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-400/10 via-transparent to-noir-600/30 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Reflection rings */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-40 h-10 border border-gold-400/10 rounded-full" />
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-52 h-12 border border-gold-400/5 rounded-full" />
          </div>

          {/* Product info */}
          <div className="text-center mt-16">
            <h3 className="font-amiri text-2xl font-bold text-cream-100 mb-2">عود ملكي — الإصدار الذهبي</h3>
            <p className="font-cormorant text-xs tracking-[0.4em] uppercase text-gold-400/40 mb-4">
              Oud Malaki — Gold Edition
            </p>
            <p className="font-amiri text-sm text-cream-200/40 max-w-md mx-auto leading-relaxed mb-6">
              إصدار محدود من ٥٠٠ قطعة فقط، مصنوع من أندر أنواع العود الكمبودي المعتّق لعشرين عاماً
            </p>
            <div className="font-amiri text-2xl text-gold-400 font-bold">٤,٨٠٠ ر.س</div>
          </div>
        </div>
      </div>
    </section>
  );
};
