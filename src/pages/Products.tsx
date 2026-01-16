import { useState } from 'react';
import { Search } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { products, getProductsByCategory } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';

const Products = () => {
  const { language, t } = useLanguage();
  const [category, setCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = getProductsByCategory(category).filter((product) => {
    const name = product.name[language].toLowerCase();
    const description = product.description[language].toLowerCase();
    const search = searchTerm.toLowerCase();
    return name.includes(search) || description.includes(search);
  });

  const categories = [
    { id: 'all', label: t.products.categories.all },
    { id: 'vegetables', label: t.products.categories.vegetables },
    { id: 'grains', label: t.products.categories.grains },
    { id: 'spices', label: t.products.categories.spices },
  ];

  return (
    <>
      <title>
        {language === 'en'
          ? "Products - Maiyeh's Village Harvest"
          : "Produits - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Shop authentic Cameroonian village produce: dry ndolé, okro, groundnuts, beans, corn, village spices. Buy wholesale or retail with nationwide delivery.'
            : "Achetez des produits authentiques des villages camerounais: ndolé sec, gombo, arachides, haricots, maïs, épices. Gros et détail avec livraison nationale."
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Banner */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom text-center text-primary-foreground">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              {t.products.title}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              {t.products.subtitle}
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 border-b border-border bg-card sticky top-16 md:top-20 z-30">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
              {/* Search */}
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={language === 'en' ? 'Search products...' : 'Rechercher des produits...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg border-0 focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      category === cat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="section-padding">
          <div className="container-custom">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground">
                  {language === 'en'
                    ? 'No products found matching your search.'
                    : 'Aucun produit trouvé correspondant à votre recherche.'}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
      <Cart />
    </>
  );
};

export default Products;
