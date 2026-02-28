import React from 'react';
import { Sun, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-lg">
                <Sun className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-2xl text-white">
                Ecobayt
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors">{t.nav.home}</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-primary transition-colors">{t.nav.about}</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-primary transition-colors">{t.nav.services}</a></li>
              <li><a href="#products" className="text-slate-400 hover:text-primary transition-colors">{t.nav.products}</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-primary transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">{t.footer.services}</h4>
            <ul className="space-y-4">
              {t.services.items.slice(0, 5).map((item, index) => (
                <li key={index}><a href="#" className="text-slate-400 hover:text-primary transition-colors">{item.title}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6">{t.footer.newsletter}</h4>
            <p className="text-slate-400 mb-4">{t.footer.newsletterDesc}</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-primary text-white"
              />
              <button className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-lg font-medium transition-colors">
                {t.footer.subscribe}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
