import { Link } from 'react-router-dom';
import { Building2, ArrowRight, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const WholesaleCTA = () => {
  const { language, t } = useLanguage();

  return (
    <section className="section-padding bg-earth-sand">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                {language === 'en' ? 'For Businesses' : 'Pour les Entreprises'}
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              {t.wholesale.title}
            </h2>
            <p className="text-muted-foreground mb-8">
              {t.wholesale.subtitle}
            </p>

            <ul className="space-y-4 mb-8">
              {t.wholesale.benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/wholesale"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-village-green-light transition-colors"
            >
              {t.wholesale.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-earth-terracotta/20 rounded-3xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl md:text-7xl font-serif font-bold text-primary mb-2">
                  20%
                </div>
              <p className="text-lg text-muted-foreground">
                  {language === 'en' ? 'Bulk Discount' : 'Réduction en Gros'}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  {language === 'en' ? 'on orders above 100,000 FCFA' : 'sur les commandes de plus de 100 000 FCFA'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WholesaleCTA;
