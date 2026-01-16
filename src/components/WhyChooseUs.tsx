import { Leaf, Truck, Shield, Heart, Users, Award } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const WhyChooseUs = () => {
  const { language } = useLanguage();

  const benefits = [
    {
      icon: Leaf,
      titleEn: 'Farm Fresh',
      titleFr: 'Fraîcheur de la Ferme',
      descEn: 'Direct from Cameroonian villages, our products are harvested fresh and dried using traditional methods.',
      descFr: 'Directement des villages camerounais, nos produits sont récoltés frais et séchés selon des méthodes traditionnelles.',
    },
    {
      icon: Shield,
      titleEn: '100% Authentic',
      titleFr: '100% Authentique',
      descEn: 'No preservatives, no additives. Pure village products just like grandmother used to make.',
      descFr: 'Sans conservateurs, sans additifs. Des produits du village purs comme grand-mère les faisait.',
    },
    {
      icon: Truck,
      titleEn: 'Nationwide Delivery',
      titleFr: 'Livraison Nationale',
      descEn: 'We deliver across all of Cameroon. From Douala to Yaoundé, Bamenda to Buea.',
      descFr: 'Nous livrons dans tout le Cameroun. De Douala à Yaoundé, Bamenda à Buéa.',
    },
    {
      icon: Heart,
      titleEn: 'Made with Love',
      titleFr: 'Fait avec Amour',
      descEn: 'Every product is carefully selected and packaged by local women cooperatives.',
      descFr: 'Chaque produit est soigneusement sélectionné et emballé par des coopératives de femmes locales.',
    },
    {
      icon: Users,
      titleEn: 'Family Business',
      titleFr: 'Entreprise Familiale',
      descEn: 'Supporting local farmers and their families while bringing village taste to your home.',
      descFr: 'Soutenir les agriculteurs locaux et leurs familles tout en apportant le goût du village chez vous.',
    },
    {
      icon: Award,
      titleEn: 'Quality Guaranteed',
      titleFr: 'Qualité Garantie',
      descEn: 'We stand behind every product. Not satisfied? We make it right.',
      descFr: 'Nous garantissons chaque produit. Pas satisfait? Nous arrangeons cela.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            {language === 'en' ? 'Why Maiyeh\'s?' : 'Pourquoi Maiyeh\'s?'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'en'
              ? 'The Village Difference'
              : 'La Différence du Village'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {language === 'en'
              ? 'We bring the authentic taste of Cameroon\'s villages directly to your kitchen with love and care.'
              : 'Nous apportons le goût authentique des villages du Cameroun directement dans votre cuisine avec amour et soin.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/30"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <benefit.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {language === 'en' ? benefit.titleEn : benefit.titleFr}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {language === 'en' ? benefit.descEn : benefit.descFr}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
