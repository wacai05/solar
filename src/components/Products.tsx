import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Products() {
  const { t, dir } = useLanguage();

  const products = [
    {
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf2f26f?q=80&w=1000&auto=format&fit=crop',
    },
    {
      image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=1000&auto=format&fit=crop',
    },
    {
      image: 'https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?q=80&w=1000&auto=format&fit=crop',
    },
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">{t.products.label}</h2>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.products.title}
            </h3>
            <p className="text-slate-600 text-lg">
              {t.products.description}
            </p>
          </div>
          <a href="#contact" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors">
            {t.products.viewAll} <ArrowRight className={`h-5 w-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.products.items.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
                <img
                  src={products[index].image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className={`absolute top-4 ${dir === 'rtl' ? 'right-4' : 'left-4'} bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wide`}>
                  {product.category}
                </div>
              </div>
              <h4 className="font-display text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                {product.name}
              </h4>
              <p className="text-slate-600">{product.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <a href="#contact" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors">
            {t.products.viewAll} <ArrowRight className={`h-5 w-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </a>
        </div>
      </div>
    </section>
  );
}
