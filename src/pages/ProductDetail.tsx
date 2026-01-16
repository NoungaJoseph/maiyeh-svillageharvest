import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Plus, Minus, MessageCircle, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { getProductBySlug } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

// Image imports
import dryNdole from '@/assets/products/dry-ndole.jpg';
import dryOkro from '@/assets/products/dry-okro.jpg';
import groundnuts from '@/assets/products/groundnuts.jpg';
import koki from '@/assets/products/koki.jpg';
import beans from '@/assets/products/beans.jpg';
import corn from '@/assets/products/corn.jpg';
import garlic from '@/assets/products/garlic.jpg';
import spices from '@/assets/products/spices.jpg';

const imageMap: Record<string, string> = {
  'dry-ndole': dryNdole,
  'dry-okro': dryOkro,
  'village-groundnuts': groundnuts,
  'koki-village': koki,
  'village-beans': beans,
  'village-corn': corn,
  'village-garlic': garlic,
  'village-spice-mix': spices,
};

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = getProductBySlug(slug || '');

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif font-bold mb-4">
              {language === 'en' ? 'Product not found' : 'Produit non trouvé'}
            </h1>
            <Link to="/products" className="text-primary hover:underline">
              {language === 'en' ? 'Back to products' : 'Retour aux produits'}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const selectedUnit = product.units[selectedUnitIndex];
  const imageSrc = imageMap[product.id] || product.image;

  const handleAddToCart = () => {
    addToCart(product, selectedUnit, quantity);
    toast.success(
      language === 'en'
        ? `${product.name.en} added to cart!`
        : `${product.name.fr} ajouté au panier!`
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CM').format(price);
  };

  const whatsappMessage = encodeURIComponent(
    language === 'en'
      ? `Hello! I'm interested in ${product.name.en} (${selectedUnit.name.en}) x ${quantity}`
      : `Bonjour! Je suis intéressé par ${product.name.fr} (${selectedUnit.name.fr}) x ${quantity}`
  );

  return (
    <>
      <title>{product.name[language]} - Maiyeh's Village Harvest</title>
      <meta name="description" content={product.description[language]} />

      <Header />
      <main className="min-h-screen bg-background">
        <div className="container-custom py-8">
          {/* Breadcrumb */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'en' ? 'Back to products' : 'Retour aux produits'}
          </Link>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Image */}
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
              <img
                src={imageSrc}
                alt={product.name[language]}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {product.name[language]}
              </h1>

              <p className="text-lg text-muted-foreground mb-6">
                {product.longDescription[language]}
              </p>

              {/* Unit Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  {t.products.selectUnit}
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {product.units.map((unit, index) => (
                    <button
                      key={unit.id}
                      onClick={() => setSelectedUnitIndex(index)}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 transition-colors ${
                        index === selectedUnitIndex
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span className="font-medium">{unit.name[language]}</span>
                      <span className="font-bold text-primary">
                        {formatPrice(unit.price)} FCFA
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-medium">{t.products.quantity}:</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-12 text-center text-xl font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="p-4 bg-secondary rounded-xl mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(selectedUnit.price * quantity)} FCFA
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-village-green-light transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {t.products.addToCart}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/237654228898?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white font-medium rounded-xl hover:bg-[#20BA5C] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                  <a
                    href="tel:+237654228898"
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-secondary text-foreground font-medium rounded-xl hover:bg-secondary/80 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    {language === 'en' ? 'Call Now' : 'Appeler'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
      <Cart />
    </>
  );
};

export default ProductDetail;
