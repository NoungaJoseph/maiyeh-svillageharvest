import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import DeliverySection from '@/components/DeliverySection';
import Testimonials from '@/components/Testimonials';
import WholesaleCTA from '@/components/WholesaleCTA';
import FloatingCTA from '@/components/FloatingCTA';
import Cart from '@/components/Cart';
import DoubleRedRoseSpotlight from '@/components/DoubleRedRoseSpotlight';
import WhyChooseUs from '@/components/WhyChooseUs';
import StatsCounter from '@/components/StatsCounter';
import ProductCategories from '@/components/ProductCategories';
import VillageStory from '@/components/VillageStory';
import Newsletter from '@/components/Newsletter';
import MeetTheFarmers from '@/components/MeetTheFarmers';
import { useLanguage } from '@/context/LanguageContext';

const Index = () => {
  const { language } = useLanguage();

  return (
    <>
      {/* SEO Meta Tags */}
      <title>
        {language === 'en'
          ? "Maiyeh's Village Harvest - Authentic Cameroonian Village Foods"
          : "Maiyeh's Village Harvest - Produits Authentiques des Villages Camerounais"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Buy authentic village foods from Cameroon: dry ndolé, okro, groundnuts, village spices, and more. Wholesale & retail. Nationwide delivery.'
            : "Achetez des produits authentiques des villages du Cameroun: ndolé sec, gombo, arachides, épices du village et plus. Gros & détail. Livraison nationale."
        }
      />

      <Header />
      <main>
        <Hero />
        <StatsCounter />
        <DoubleRedRoseSpotlight />
        <WhyChooseUs />
        <ProductCategories />
        <FeaturedProducts />
        <MeetTheFarmers />
        <VillageStory />
        <DeliverySection />
        <WholesaleCTA />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <FloatingCTA />
      <Cart />
    </>
  );
};

export default Index;
