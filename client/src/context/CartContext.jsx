import { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

// eCommerce: Cart context manages the shopping cart state for premium plans and job credits
const CartContext = createContext(null);

export const PRODUCTS = {
  premium_monthly: {
    id: 'premium_monthly',
    name: 'Premium Monthly',
    type: 'premium_monthly',
    price: 999,
    description: 'Unlock premium jobs, AI resume feedback, early access',
    tag: 'Most Popular',
    forRole: 'seeker',
  },
  premium_annual: {
    id: 'premium_annual',
    name: 'Premium Annual',
    type: 'premium_annual',
    price: 7999,
    description: 'All premium benefits for a full year. Save 33%!',
    tag: 'Best Value',
    forRole: 'seeker',
  },
  credits_5: {
    id: 'credits_5',
    name: '5 Job Posting Credits',
    type: 'credits_5',
    price: 3649,
    description: 'Post up to 5 jobs or internships on the platform',
    tag: '',
    forRole: 'employer',
  },
  credits_20: {
    id: 'credits_20',
    name: '20 Job Posting Credits',
    type: 'credits_20',
    price: 13699,
    description: 'Best value for active hiring teams. Save 32%!',
    tag: 'Best Value',
    forRole: 'employer',
  },
};

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (product) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        toast('Item already in cart', { icon: 'ℹ️' });
        return prev;
      }
      toast.success(`${product.name} added to cart`);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success('Item removed');
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = parseFloat((subtotal * 0.18).toFixed(2));
  const total = parseFloat((subtotal + tax).toFixed(2));

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, subtotal, tax, total, itemCount: items.length }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
