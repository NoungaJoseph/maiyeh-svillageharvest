import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight } from 'lucide-react';

import dryNdoleImg from '@/assets/products/dry-ndole.jpg';
import spicesImg from '@/assets/products/spices.jpg';
import groundnutsImg from '@/assets/products/groundnuts.jpg';
import driedFishImg from '@/assets/products/dried-fish.jpg';

const ProductCategories = () => {
  const { language } = useLanguage();

  const categories = [
    {
      image: dryNdoleImg,
      nameEn: 'Dried Vegetables',
      nameFr: 'Légumes Séchés',
      descEn: 'Ndolé, Okro, and more',
      descFr: 'Ndolé, Gombo, et plus',
      filter: 'vegetables',
    },
    {
      image: spicesImg,
      nameEn: 'Village Spices',
      nameFr: 'Épices du Village',
      descEn: 'Traditional seasonings',
      descFr: 'Assaisonnements traditionnels',
      filter: 'spices',
    },
    {
      image: groundnutsImg,
      nameEn: 'Grains & Legumes',
      nameFr: 'Céréales & Légumineuses',
      descEn: 'Groundnuts, beans, corn',
      descFr: 'Arachides, haricots, maïs',
      filter: 'grains',
    },
    {
      image: driedFishImg,
      nameEn: 'Proteins & Oils',
      nameFr: 'Protéines & Huiles',
      descEn: 'Fish, crayfish, palm oil',
      descFr: 'Poisson, écrevisses, huile de palme',
      filter: 'proteins',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
            {language === 'en' ? 'Browse Categories' : 'Parcourir les Catégories'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'en'
              ? 'Explore Our Village Collection'
              : 'Explorez Notre Collection du Village'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/products?category=${category.filter}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] block"
            >
              <img
                src={category.image}
                alt={language === 'en' ? category.nameEn : category.nameFr}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1">
                  {language === 'en' ? category.nameEn : category.nameFr}
                </h3>
                <p className="text-white/80 text-sm mb-3">
                  {language === 'en' ? category.descEn : category.descFr}
                </p>
                <span className="inline-flex items-center text-white text-sm font-medium group-hover:gap-2 transition-all">
                  {language === 'en' ? 'Shop Now' : 'Acheter'}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
