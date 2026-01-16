import { X, Minus, Plus, Trash2, MessageCircle, Mail } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const { language, t } = useLanguage();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CM').format(price);
  };

  const generateOrderMessage = () => {
    const lines = items.map(
      (item) =>
        `• ${item.product.name[language]} (${item.unit.name[language]}) x ${item.quantity} = ${formatPrice(item.unit.price * item.quantity)} FCFA`
    );
    const total = `\n\nTotal: ${formatPrice(totalPrice)} FCFA`;
    const greeting = language === 'en' 
      ? "Hello! I'd like to place an order:\n\n"
      : "Bonjour! Je souhaite passer une commande:\n\n";
    return encodeURIComponent(greeting + lines.join('\n') + total);
  };

  const handleWhatsAppOrder = () => {
    window.open(`https://wa.me/237654228898?text=${generateOrderMessage()}`, '_blank');
  };

  const handleEmailOrder = () => {
    const subject = encodeURIComponent(language === 'en' ? 'Order from Maiyeh\'s Village Harvest' : 'Commande de Maiyeh\'s Village Harvest');
    window.open(`mailto:lindamaiyeh@gmail.com?subject=${subject}&body=${generateOrderMessage()}`, '_blank');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-card shadow-elevated animate-slide-in-right overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-serif text-xl font-semibold">{t.cart.title}</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-muted-foreground mb-4">{t.cart.empty}</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-primary font-medium hover:underline"
              >
                {t.cart.continueShopping}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.unit.id}`}
                  className="flex gap-4 p-4 bg-secondary/50 rounded-xl"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1">
                      {item.product.name[language]}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {item.unit.name[language]}
                    </p>
                    <p className="font-semibold text-primary">
                      {formatPrice(item.unit.price * item.quantity)} FCFA
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeFromCart(item.product.id, item.unit.id)}
                      className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.unit.id, item.quantity - 1)}
                        className="p-1 rounded bg-secondary hover:bg-border transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.unit.id, item.quantity + 1)}
                        className="p-1 rounded bg-secondary hover:bg-border transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">{t.cart.total}</span>
              <span className="text-xl font-bold text-primary">
                {formatPrice(totalPrice)} FCFA
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-muted-foreground text-center">
                {t.cart.orderVia}:
              </p>
              <button
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#20BA5C] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </button>
              <button
                onClick={handleEmailOrder}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-village-green-light transition-colors"
              >
                <Mail className="w-5 h-5" />
                Email
              </button>
            </div>

            <button
              onClick={clearCart}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
