import { useLanguage } from '@/context/LanguageContext';
import { Package, Users, MapPin, Star } from 'lucide-react';

const StatsCounter = () => {
  const { language } = useLanguage();

  const stats = [
    {
      icon: Package,
      value: '50+',
      labelEn: 'Village Products',
      labelFr: 'Produits du Village',
    },
    {
      icon: Users,
      value: '2,000+',
      labelEn: 'Happy Customers',
      labelFr: 'Clients Satisfaits',
    },
    {
      icon: MapPin,
      value: '10+',
      labelEn: 'Cities Served',
      labelFr: 'Villes Desservies',
    },
    {
      icon: Star,
      value: '4.9',
      labelEn: 'Customer Rating',
      labelFr: 'Note Client',
    },
  ];

  return (
    <section className="py-12 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-foreground/10 rounded-full mb-3">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-primary-foreground/80 text-sm md:text-base">
                {language === 'en' ? stat.labelEn : stat.labelFr}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
