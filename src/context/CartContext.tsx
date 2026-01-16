import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, ProductUnit } from '@/data/products';

export interface CartItem {
  product: Product;
  unit: ProductUnit;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, unit: ProductUnit, quantity: number) => void;
  removeFromCart: (productId: string, unitId: string) => void;
  updateQuantity: (productId: string, unitId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, unit: ProductUnit, quantity: number) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.unit.id === unit.id
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prev, { product, unit, quantity }];
    });
  };

  const removeFromCart = (productId: string, unitId: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.unit.id === unitId))
    );
  };

  const updateQuantity = (productId: string, unitId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, unitId);
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.unit.id === unitId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.unit.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
