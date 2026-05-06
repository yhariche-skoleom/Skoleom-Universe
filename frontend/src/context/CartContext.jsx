import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [open, setOpen] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) { setCart({ items: [], total: 0 }); return; }
    try { setCart(await cartAPI.get()); } catch { /* ignore */ }
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const addItem = useCallback(async (productId, quantity = 1, capsuleId = null) => {
    if (!user) throw new Error('LOGIN_REQUIRED');
    const updated = await cartAPI.add({ productId, quantity, capsuleId });
    setCart(updated);
    setOpen(true);
    return updated;
  }, [user]);

  const updateItem = useCallback(async (itemId, quantity) => {
    const updated = await cartAPI.update(itemId, { quantity });
    setCart(updated);
  }, []);

  const removeItem = useCallback(async (itemId) => {
    const updated = await cartAPI.remove(itemId);
    setCart(updated);
  }, []);

  const checkout = useCallback(async (paymentMethod = 'skoleom-pay') => {
    const order = await cartAPI.checkout({ paymentMethod });
    await refresh();
    return order;
  }, [refresh]);

  return (
    <CartContext.Provider value={{ cart, open, setOpen, addItem, updateItem, removeItem, checkout, refresh, count: cart.items?.length || 0 }}>
      {children}
    </CartContext.Provider>
  );
}
