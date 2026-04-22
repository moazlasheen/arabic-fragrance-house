import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section id="contact" className="relative py-32 lg:py-40" aria-label="تواصل معنا">
      <div className="divider-gold w-full mb-32" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Info Side */}
          <div>
            <span className="font-cormorant text-xs tracking-[0.5em] uppercase text-gold-400/50 block mb-4">
              Get in Touch
            </span>
            <h2 className="font-amiri text-4xl md:text-5xl lg:text-6xl font-bold text-gold-gradient leading-tight mb-8">
              تواصل معنا
            </h2>
            <p className="font-amiri text-base text-cream-200/50 leading-relaxed mb-12 max-w-md">
              نسعد بخدمتك وتقديم استشارة عطرية مخصصة لك. زُرنا في معرضنا أو تواصل معنا عبر القنوات التالية
            </p>

            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  label: 'المعرض الرئيسي',
                  value: 'طريق الملك فهد، حي العليا، الرياض',
                },
                {
                  icon: Phone,
                  label: 'الهاتف',
                  value: '+966 11 234 5678',
                },
                {
                  icon: Mail,
                  label: 'البريد الإلكتروني',
                  value: 'info@daralaseel.com',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-5">
                    <div className="w-11 h-11 border border-gold-400/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-gold-400/70" />
                    </div>
                    <div>
                      <div className="font-amiri text-sm text-gold-400/60 mb-1">{item.label}</div>
                      <div className="font-amiri text-base text-cream-200/80" dir="auto">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Operating hours */}
            <div className="mt-12 p-6 gold-border-glow bg-noir-500/20">
              <div className="font-amiri text-sm text-gold-400 mb-3">ساعات العمل</div>
              <div className="space-y-2">
                <div className="flex justify-between font-amiri text-sm">
                  <span className="text-cream-200/50">السبت — الخميس</span>
                  <span className="text-cream-200/70">١٠:٠٠ ص — ١٠:٠٠ م</span>
                </div>
                <div className="flex justify-between font-amiri text-sm">
                  <span className="text-cream-200/50">الجمعة</span>
                  <span className="text-cream-200/70">٤:٠٠ م — ١٠:٠٠ م</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="font-amiri text-sm text-cream-200/50 block mb-2">
                  الاسم الكامل
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border border-gold-400/15 px-5 py-3.5 font-amiri text-cream-200/80 placeholder:text-cream-200/20 focus:border-gold-400/40 focus:outline-none transition-colors duration-300"
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="font-amiri text-sm text-cream-200/50 block mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border border-gold-400/15 px-5 py-3.5 font-amiri text-cream-200/80 placeholder:text-cream-200/20 focus:border-gold-400/40 focus:outline-none transition-colors duration-300"
                    placeholder="example@email.com"
                    dir="ltr"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="font-amiri text-sm text-cream-200/50 block mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-transparent border border-gold-400/15 px-5 py-3.5 font-amiri text-cream-200/80 placeholder:text-cream-200/20 focus:border-gold-400/40 focus:outline-none transition-colors duration-300"
                    placeholder="+966 5XX XXX XXXX"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="font-amiri text-sm text-cream-200/50 block mb-2">
                  رسالتك
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border border-gold-400/15 px-5 py-3.5 font-amiri text-cream-200/80 placeholder:text-cream-200/20 focus:border-gold-400/40 focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="كيف يمكننا مساعدتك؟"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-luxury w-full px-8 py-4 font-amiri text-base text-gold-400 flex items-center justify-center gap-3 group"
              >
                <span>إرسال الرسالة</span>
                <Send size={16} className="text-gold-400/70 group-hover:text-gold-400 transition-colors -rotate-90" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
