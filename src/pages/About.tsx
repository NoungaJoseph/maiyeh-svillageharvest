import { Users, Leaf, Heart, Award } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';
import heroBg from '@/assets/hero-bg.jpg';

const About = () => {
  const { language, t } = useLanguage();

  const values = [
    {
      icon: Leaf,
      title: t.about.values.authenticity,
      description:
        language === 'en'
          ? 'We source directly from village farmers using traditional methods'
          : 'Nous nous approvisionnons directement auprès des agriculteurs villageois utilisant des méthodes traditionnelles',
    },
    {
      icon: Award,
      title: t.about.values.quality,
      description:
        language === 'en'
          ? 'Every product is carefully selected and quality-checked'
          : 'Chaque produit est soigneusement sélectionné et contrôlé',
    },
    {
      icon: Users,
      title: t.about.values.community,
      description:
        language === 'en'
          ? 'We support local farming communities across Cameroon'
          : 'Nous soutenons les communautés agricoles locales à travers le Cameroun',
    },
    {
      icon: Heart,
      title: t.about.values.sustainability,
      description:
        language === 'en'
          ? 'Promoting sustainable farming and eco-friendly practices'
          : 'Promotion de l\'agriculture durable et des pratiques écologiques',
    },
  ];

  return (
    <>
      <title>
        {language === 'en'
          ? "About Us - Maiyeh's Village Harvest"
          : "À Propos - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Learn about Maiyeh\'s Village Harvest - your trusted source for authentic Cameroonian village foods since 2020.'
            : "Découvrez Maiyeh's Village Harvest - votre source de confiance pour les produits authentiques des villages camerounais depuis 2020."
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="relative py-24 md:py-32">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          >
            <div className="absolute inset-0 bg-hero-gradient" />
          </div>
          <div className="container-custom relative z-10 text-center text-primary-foreground">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              {t.about.title}
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {t.about.subtitle}
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-serif font-bold mb-6">
                {language === 'en' ? 'Our Story' : 'Notre Histoire'}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t.about.story}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.about.mission}
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary/50">
          <div className="container-custom">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">
              {t.about.values.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-6 bg-card rounded-2xl shadow-soft text-center"
                >
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Source */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-serif font-bold text-center mb-8">
                {language === 'en' ? 'How We Source Our Products' : 'Comment Nous Sourçons Nos Produits'}
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  {language === 'en'
                    ? 'We work directly with village farmers across Cameroon, from the lush highlands of the West to the fertile plains of the Centre and Littoral regions. Our network of trusted suppliers ensures that every product meets our strict quality standards.'
                    : "Nous travaillons directement avec les agriculteurs villageois à travers le Cameroun, des hautes terres luxuriantes de l'Ouest aux plaines fertiles des régions du Centre et du Littoral. Notre réseau de fournisseurs de confiance garantit que chaque produit répond à nos normes de qualité strictes."}
                </p>
                <p>
                  {language === 'en'
                    ? 'All our products are naturally grown without harmful chemicals, sun-dried using traditional methods, and carefully packaged to preserve freshness. We believe in fair trade practices, ensuring our farmers receive fair compensation for their hard work.'
                    : "Tous nos produits sont cultivés naturellement sans produits chimiques nocifs, séchés au soleil selon des méthodes traditionnelles et soigneusement emballés pour préserver leur fraîcheur. Nous croyons aux pratiques de commerce équitable, garantissant à nos agriculteurs une rémunération juste pour leur travail acharné."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
      <Cart />
    </>
  );
};

export default About;
