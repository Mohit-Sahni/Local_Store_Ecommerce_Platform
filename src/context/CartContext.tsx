import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Product, CartItem, Order, ShippingAddress } from '../data/products';

interface CartContextType {
  items: CartItem[];
  orders: Order[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getDiscount: () => number;
  getDelivery: () => number;
  getTotal: () => number;
  cartCount: number;
  placeOrder: (address: ShippingAddress, paymentMethod: string) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('vm_cart');
    if (stored) setItems(JSON.parse(stored));
    const storedOrders = localStorage.getItem('vm_orders');
    if (storedOrders) setOrders(JSON.parse(storedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('vm_cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('vm_orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: Math.min(i.quantity + qty, product.stock) }
            : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems(prev =>
      prev.map(i =>
        i.product.id === productId
          ? { ...i, quantity: Math.min(qty, i.product.stock) }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const getSubtotal = () =>
    items.reduce((sum, i) => sum + i.product.originalPrice * i.quantity, 0);

  const getDiscount = () =>
    items.reduce((sum, i) => sum + (i.product.originalPrice - i.product.price) * i.quantity, 0);

  const getDelivery = () => {
    const subtotal = getSubtotal() - getDiscount();
    return subtotal >= 500 ? 0 : 40;
  };

  const getTotal = () => getSubtotal() - getDiscount() + getDelivery();

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const placeOrder = (address: ShippingAddress, paymentMethod: string): string => {
    const orderId = 'VM' + Date.now().toString().slice(-8);
    const order: Order = {
      id: orderId,
      items: [...items],
      subtotal: getSubtotal(),
      discount: getDiscount(),
      delivery: getDelivery(),
      total: getTotal(),
      status: 'Confirmed',
      date: new Date().toISOString(),
      shippingAddress: address,
      paymentMethod,
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return orderId;
  };

  return (
    <CartContext.Provider value={{
      items, orders, addToCart, removeFromCart, updateQuantity,
      clearCart, getSubtotal, getDiscount, getDelivery, getTotal,
      cartCount, placeOrder,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
