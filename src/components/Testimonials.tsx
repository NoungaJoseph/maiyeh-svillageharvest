import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const testimonials = {
  en: [
    {
      name: 'Marie Ngono',
      location: 'Yaoundé',
      text: 'The quality of the ndolé leaves is exceptional! They remind me of my grandmother\'s cooking. Fast delivery too!',
      rating: 5,
    },
    {
      name: 'Jean-Pierre Kamga',
      location: 'Douala',
      text: 'As a restaurant owner, I rely on Maiyeh\'s for bulk orders. Their village groundnuts are the best in the market.',
      rating: 5,
    },
    {
      name: 'Aminata Fofana',
      location: 'Bafoussam',
      text: 'Finally, authentic village spices delivered to my door! The country pepper has amazing flavor.',
      rating: 5,
    },
    {
      name: 'Paul Etame',
      location: 'Buea',
      text: 'Intercity delivery was smooth and the products arrived fresh. Will definitely order again!',
      rating: 5,
    },
  ],
  fr: [
    {
      name: 'Marie Ngono',
      location: 'Yaoundé',
      text: 'La qualité des feuilles de ndolé est exceptionnelle! Elles me rappellent la cuisine de ma grand-mère. Livraison rapide aussi!',
      rating: 5,
    },
    {
      name: 'Jean-Pierre Kamga',
      location: 'Douala',
      text: 'En tant que propriétaire de restaurant, je compte sur Maiyeh\'s pour les commandes en gros. Leurs arachides du village sont les meilleures du marché.',
      rating: 5,
    },
    {
      name: 'Aminata Fofana',
      location: 'Bafoussam',
      text: 'Enfin, des épices authentiques du village livrées à ma porte! Le poivre de pays a une saveur incroyable.',
      rating: 5,
    },
    {
      name: 'Paul Etame',
      location: 'Buea',
      text: 'La livraison interurbaine s\'est bien passée et les produits sont arrivés frais. Je commanderai certainement à nouveau!',
      rating: 5,
    },
  ],
};

const Testimonials = () => {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTestimonials = testimonials[language];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % currentTestimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentTestimonials.length]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + currentTestimonials.length) % currentTestimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % currentTestimonials.length);
  };

  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 text-center">
            <Quote className="w-12 h-12 mx-auto mb-6 text-harvest-gold opacity-50" />
            
            <p className="text-lg md:text-xl italic mb-8 leading-relaxed">
              "{currentTestimonials[currentIndex].text}"
            </p>

            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-harvest-gold"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            <p className="font-semibold">{currentTestimonials[currentIndex].name}</p>
            <p className="text-sm text-primary-foreground/70">
              {currentTestimonials[currentIndex].location}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrev}
              className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {currentTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-harvest-gold' : 'bg-primary-foreground/30'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
