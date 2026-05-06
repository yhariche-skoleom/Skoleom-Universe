import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function CartDrawer() {
  const { open, setOpen, cart, updateItem, removeItem, checkout } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) { setOpen(false); navigate('/login'); return; }
    try {
      const order = await checkout('skoleom-pay');
      setOpen(false);
      navigate(`/orders/${order.id}`);
    } catch (e) { console.error(e); }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[71] w-full max-w-md bg-skoleom-gray-950 border-l border-white/10 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-skoleom-lime/20 flex items-center justify-center">
                  <ShoppingBag size={18} className="text-skoleom-lime" />
                </div>
                <div>
                  <h3 className="font-bold">Mon panier</h3>
                  <p className="text-xs text-white/50">{cart.items?.length || 0} article(s)</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-2 rounded-full hover:bg-white/10">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {!cart.items?.length && (
                <div className="text-center py-20 text-white/40">
                  <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
                  <p>Votre panier est vide</p>
                  <p className="text-xs mt-2">Découvrez nos contenus shoppables</p>
                </div>
              )}

              {cart.items?.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  className="glass rounded-2xl p-4 flex gap-4"
                >
                  <img
                    src={item.product?.image}
                    alt={item.product?.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-skoleom-lime uppercase tracking-wide font-bold">{item.product?.brand}</p>
                    <p className="font-semibold text-sm truncate">{item.product?.name}</p>
                    <p className="text-skoleom-orange font-bold mt-1">{item.product?.price?.toFixed(2)} €</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateItem(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"><Minus size={12} /></button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateItem(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"><Plus size={12} /></button>
                      <button onClick={() => removeItem(item.id)} className="ml-auto p-1.5 hover:text-skoleom-orange"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {cart.items?.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between text-sm text-white/60">
                  <span>Sous-total</span>
                  <span>{cart.total?.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-sm text-white/60">
                  <span>Livraison</span>
                  <span className="text-skoleom-lime">Offerte</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-3 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-gradient">{cart.total?.toFixed(2)} €</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="btn-skoleom w-full flex items-center justify-center gap-2"
                >
                  Payer avec Skoleom Pay <ArrowRight size={18} />
                </button>
                <p className="text-center text-xs text-white/40">
                  Paiement souverain et sécurisé · RGPD compliant
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
