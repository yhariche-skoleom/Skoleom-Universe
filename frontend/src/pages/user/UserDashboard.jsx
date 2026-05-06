import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Clock, Package, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cartAPI } from '../../services/api';

export default function UserDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    cartAPI.myOrders().then(setOrders).catch(() => {});
  }, []);

  const stats = [
    { icon: Package, label: 'Commandes', value: orders.length, color: '#A8FF35' },
    { icon: ShoppingBag, label: 'Total dépensé', value: `${orders.reduce((s, o) => s + o.total, 0).toFixed(2)} €`, color: '#FF6B35' },
    { icon: Heart, label: 'Favoris', value: 0, color: '#FFD600' },
    { icon: Clock, label: 'Heures regardées', value: '12h', color: '#0033FF' },
  ];

  return (
    <div className="pt-32 px-6 lg:px-10 max-w-[1600px] mx-auto pb-20">
      <h1 className="display-text text-5xl md:text-6xl mb-2">
        Bienvenue, <span className="text-gradient">{user?.firstName}</span>
      </h1>
      <p className="text-white/60 mb-12">Votre univers Skoleom personnalisé.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass rounded-2xl p-7 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30" style={{ background: s.color }} />
            <s.icon size={24} className="mb-4" style={{ color: s.color }} />
            <div className="display-text text-3xl">{s.value}</div>
            <p className="text-sm text-white/50 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="display-text text-3xl mb-6 flex items-center justify-between">
        Commandes récentes
        <Link to="/orders" className="text-sm text-white/60 hover:text-skoleom-lime flex items-center gap-1 font-sans normal-case">
          Tout voir <ArrowRight size={14} />
        </Link>
      </h2>

      {orders.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <Package size={40} className="mx-auto mb-4 text-white/30" />
          <p className="text-white/60 mb-4">Aucune commande pour le moment</p>
          <Link to="/content" className="btn-ghost inline-block">Découvrir les contenus</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.slice(0, 5).map((o) => (
            <div key={o.id} className="glass rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-skoleom-lime/20 flex items-center justify-center">
                <Package className="text-skoleom-lime" size={20} />
              </div>
              <div className="flex-1">
                <p className="font-bold">{o.id}</p>
                <p className="text-xs text-white/50">{new Date(o.createdAt).toLocaleString('fr-FR')} · {o.items.length} article(s)</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-skoleom-lime">{o.total.toFixed(2)} €</p>
                <p className="text-xs text-white/50 capitalize">{o.status}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
