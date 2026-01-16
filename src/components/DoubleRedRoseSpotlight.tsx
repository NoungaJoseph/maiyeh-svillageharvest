import { Sparkles, Heart, Shield, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import doubleRedRoseImage from '@/assets/products/double-red-rose.jpg';

const DoubleRedRoseSpotlight = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      badge: 'Featured Health Product',
      title: 'Double Red Rose',
      subtitle: 'Premium Red Superfood Gel',
      description:
        'Experience the power of nature with Double Red Rose – a potent red superfood gel enriched with 12 different fruits and powerful antioxidants including resveratrol, zeaxanthin, polyphenols, quercetin, carotenes, and phytonutrients.',
      benefits: [
        { icon: Heart, text: 'Supports cardiovascular health' },
        { icon: Shield, text: 'Rich in antioxidants' },
        { icon: Sparkles, text: 'Anti-aging properties' },
      ],
      cta: 'Order on WhatsApp',
      learnMore: 'Learn More',
      price: '25,000 FCFA',
    },
    fr: {
      badge: 'Produit de Santé Vedette',
      title: 'Double Red Rose',
      subtitle: 'Gel Superaliment Rouge Premium',
      description:
        'Découvrez la puissance de la nature avec Double Red Rose – un gel superaliment rouge puissant enrichi de 12 fruits différents et d\'antioxydants puissants dont le resvératrol, la zéaxanthine, les polyphénols, la quercétine, les carotènes et les phytonutriments.',
      benefits: [
        { icon: Heart, text: 'Soutient la santé cardiovasculaire' },
        { icon: Shield, text: 'Riche en antioxydants' },
        { icon: Sparkles, text: 'Propriétés anti-âge' },
      ],
      cta: 'Commander via WhatsApp',
      learnMore: 'En Savoir Plus',
      price: '25 000 FCFA',
    },
  };

  const t = content[language];

  const handleWhatsAppOrder = () => {
    const message =
      language === 'en'
        ? `Hello! I'm interested in ordering Double Red Rose (25,000 FCFA). Please provide more details.`
        : `Bonjour! Je suis intéressé(e) par Double Red Rose (25 000 FCFA). Veuillez me donner plus de détails.`;
    const url = `https://wa.me/237654228898?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="section-padding bg-gradient-to-br from-rose-50 via-red-50 to-orange-50 dark:from-rose-950/30 dark:via-red-950/30 dark:to-orange-950/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-rose-200/40 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-red-200/30 to-transparent rounded-full blur-2xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400/30 to-red-500/30 rounded-3xl blur-2xl transform scale-95" />
              
              {/* Main image container */}
              <div className="relative bg-white dark:bg-card rounded-3xl p-8 shadow-2xl border border-rose-100 dark:border-rose-900/50">
                <img
                  src={doubleRedRoseImage}
                  alt="Double Red Rose Premium Superfood"
                  className="w-full h-auto object-contain rounded-2xl"
                />
                
                {/* Price badge */}
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-rose-500 to-red-600 text-white px-6 py-3 rounded-2xl shadow-lg">
                  <span className="text-sm opacity-80">{language === 'en' ? 'Only' : 'Seulement'}</span>
                  <span className="block text-xl font-bold">{t.price}</span>
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-rose-400 to-red-500 rounded-full opacity-20 animate-pulse" />
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full opacity-30" />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500/10 to-red-500/10 text-rose-600 dark:text-rose-400 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              {t.badge}
            </span>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">
              {t.title}
            </h2>
            <p className="text-xl text-rose-600 dark:text-rose-400 font-medium mb-6">
              {t.subtitle}
            </p>

            {/* Description */}
            <p className="text-muted-foreground text-lg mb-8 max-w-xl">
              {t.description}
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {t.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white dark:bg-card px-4 py-2 rounded-full shadow-sm border border-rose-100 dark:border-rose-900/50"
                >
                  <benefit.icon className="w-5 h-5 text-rose-500" />
                  <span className="text-sm font-medium text-foreground">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={handleWhatsAppOrder}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-rose-500 to-red-600 text-white rounded-xl font-semibold hover:from-rose-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t.cta}
              </button>
              <a
                href="https://www.doubleredrose.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-card text-rose-600 dark:text-rose-400 border-2 border-rose-200 dark:border-rose-800 rounded-xl font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-all"
              >
                {t.learnMore}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoubleRedRoseSpotlight;
