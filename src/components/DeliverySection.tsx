import { Truck, MapPin, Package } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const DeliverySection = () => {
  const { t } = useLanguage();

  const methods = [
    {
      icon: MapPin,
      ...t.delivery.methods.pickup,
    },
    {
      icon: Truck,
      ...t.delivery.methods.local,
    },
    {
      icon: Package,
      ...t.delivery.methods.intercity,
    },
  ];

  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t.delivery.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t.delivery.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {methods.map((method, index) => (
            <div
              key={index}
              className="p-6 md:p-8 bg-secondary/50 rounded-2xl text-center hover:bg-secondary transition-colors group"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <method.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">{method.title}</h3>
              <p className="text-muted-foreground">{method.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
