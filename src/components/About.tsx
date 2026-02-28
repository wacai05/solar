import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, Users, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t, dir } = useLanguage();

  const icons = [
    <Target className="h-6 w-6" />,
    <Lightbulb className="h-6 w-6" />,
    <Users className="h-6 w-6" />,
    <Leaf className="h-6 w-6" />,
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">{t.about.label}</h2>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              {t.about.title}
            </h3>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              {t.about.p2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.about.values.map((value, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {icons[index]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{value.title}</h4>
                    <p className="text-sm text-slate-600">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-64 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?q=80&w=1000&auto=format&fit=crop" 
                    alt="Solar Installation" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-40 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop" 
                    alt="Green Energy" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden h-40 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1545208942-e94b89d6d246?q=80&w=1000&auto=format&fit=crop" 
                    alt="Solar Panels Roof" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop" 
                    alt="Engineer Working" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/5 to-blue-500/5 rounded-full blur-3xl" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
