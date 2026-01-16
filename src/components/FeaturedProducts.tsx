import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProducts } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const { t } = useLanguage();
  const featured = getFeaturedProducts();

  return (
    <section className="section-padding bg-earth-gradient">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">
              {t.products.featured}
            </h2>
            <p className="text-muted-foreground max-w-xl">
              {t.products.subtitle}
            </p>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-2 font-medium text-primary hover:text-village-green-light transition-colors"
          >
            {t.products.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
