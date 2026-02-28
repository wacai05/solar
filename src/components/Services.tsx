import React from 'react';
import { motion } from 'motion/react';
import { Zap, Home, Settings, ShieldCheck, Sun, Battery } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const icons = [
    <Home className="h-6 w-6" />,
    <Zap className="h-6 w-6" />,
    <Battery className="h-6 w-6" />,
    <Settings className="h-6 w-6" />,
    <Sun className="h-6 w-6" />,
    <ShieldCheck className="h-6 w-6" />,
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">{t.services.label}</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t.services.title}
          </h3>
          <p className="text-slate-600 text-lg">
            {t.services.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {icons[index]}
              </div>
              <h4 className="font-display text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
