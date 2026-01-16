import { Link } from 'react-router-dom';
import { MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  const { language, t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 py-20 md:py-32">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium bg-harvest-gold/20 text-harvest-gold rounded-full border border-harvest-gold/30">
            🌾 {language === 'en' ? 'Authentic Village Produce' : 'Produits Authentiques du Village'}
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6 leading-tight">
            {t.hero.title}
            <span className="block text-harvest-gold mt-2">{t.hero.subtitle}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/237654228898?text=Hello!%20I%20want%20to%20order%20from%20Maiyeh's%20Village%20Harvest"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#20BA5C] transition-all shadow-elevated hover:shadow-glow"
            >
              <MessageCircle className="w-5 h-5" />
              {t.hero.cta.whatsapp}
            </a>
            
            <a
              href="tel:+237654228898"
              className="flex items-center gap-2 px-6 py-3.5 bg-primary-foreground text-village-green font-semibold rounded-lg hover:bg-primary-foreground/90 transition-all"
            >
              <Phone className="w-5 h-5" />
              {t.hero.cta.call}
            </a>
            
            <Link
              to="/products"
              className="flex items-center gap-2 px-6 py-3.5 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
              {t.hero.cta.browse}
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="text-primary-foreground/80">
              <span className="text-2xl font-bold text-harvest-gold">100%</span>
              <span className="block text-sm">Village Fresh</span>
            </div>
            <div className="text-primary-foreground/80">
              <span className="text-2xl font-bold text-harvest-gold">10+</span>
              <span className="block text-sm">Regions Served</span>
            </div>
            <div className="text-primary-foreground/80">
              <span className="text-2xl font-bold text-harvest-gold">500+</span>
              <span className="block text-sm">Happy Customers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
