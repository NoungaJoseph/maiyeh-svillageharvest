import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { Product } from '@/data/products';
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

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const selectedUnit = product.units[selectedUnitIndex];
  const imageSrc = imageMap[product.id] || product.image;

  const handleAddToCart = () => {
    addToCart(product, selectedUnit, quantity);
    toast.success(
      language === 'en'
        ? `${product.name.en} added to cart!`
        : `${product.name.fr} ajouté au panier!`
    );
    setQuantity(1);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CM').format(price);
  };

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300">
      {/* Image */}
      <Link to={`/products/${product.slug}`} className="block aspect-square overflow-hidden">
        <img
          src={imageSrc}
          alt={product.name[language]}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Content */}
      <div className="p-4 md:p-5">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {product.name[language]}
          </h3>
        </Link>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description[language]}
        </p>

        {/* Unit Selector */}
        <div className="mb-4">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            {t.products.selectUnit}
          </label>
          <select
            value={selectedUnitIndex}
            onChange={(e) => setSelectedUnitIndex(Number(e.target.value))}
            className="w-full px-3 py-2 text-sm bg-secondary rounded-lg border-0 focus:ring-2 focus:ring-primary"
          >
            {product.units.map((unit, index) => (
              <option key={unit.id} value={index}>
                {unit.name[language]} - {formatPrice(unit.price)} FCFA
              </option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-muted-foreground">{t.products.quantity}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Total</span>
            <p className="text-lg font-bold text-primary">
              {formatPrice(selectedUnit.price * quantity)} FCFA
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-village-green-light transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">{t.products.addToCart}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
