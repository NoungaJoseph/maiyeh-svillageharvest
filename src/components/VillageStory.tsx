import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const VillageStory = () => {
  const { language } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src={heroBg}
                alt="Cameroonian village market"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
            {/* Floating Quote Card */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-card rounded-2xl p-6 shadow-xl max-w-xs border border-border">
              <Quote className="w-8 h-8 text-primary mb-3" />
              <p className="text-foreground italic text-sm leading-relaxed">
                {language === 'en'
                  ? '"Every product tells the story of our ancestors and the rich lands of Cameroon."'
                  : '"Chaque produit raconte l\'histoire de nos ancêtres et des terres riches du Cameroun."'}
              </p>
              <p className="text-primary font-semibold mt-3 text-sm">- Maiyeh Linda</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              {language === 'en' ? 'Our Story' : 'Notre Histoire'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              {language === 'en'
                ? 'From Village Gardens to Your Kitchen'
                : 'Des Jardins du Village à Votre Cuisine'}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {language === 'en'
                  ? 'Maiyeh\'s Village Harvest was born from a simple desire: to bring the authentic flavors of Cameroon\'s villages to families across the nation.'
                  : 'Maiyeh\'s Village Harvest est née d\'un simple désir: apporter les saveurs authentiques des villages du Cameroun aux familles à travers le pays.'}
              </p>
              <p>
                {language === 'en'
                  ? 'We work directly with local farmers and women cooperatives in the Northwest, West, and Southwest regions to source the finest dry ndolé, village spices, groundnuts, and traditional ingredients.'
                  : 'Nous travaillons directement avec les agriculteurs locaux et les coopératives de femmes dans les régions du Nord-Ouest, de l\'Ouest et du Sud-Ouest pour nous procurer les meilleurs ndolé sec, épices du village, arachides et ingrédients traditionnels.'}
              </p>
              <p>
                {language === 'en'
                  ? 'Every purchase supports local communities and preserves the culinary heritage that makes Cameroonian cuisine so special.'
                  : 'Chaque achat soutient les communautés locales et préserve le patrimoine culinaire qui rend la cuisine camerounaise si spéciale.'}
              </p>
            </div>
            <Link to="/about">
              <Button variant="outline" size="lg" className="mt-8 gap-2 rounded-xl">
                {language === 'en' ? 'Read Our Full Story' : 'Lire Notre Histoire Complète'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VillageStory;
