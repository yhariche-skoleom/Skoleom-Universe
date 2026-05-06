import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';
import { Users, Package, Film, Sparkles, ShoppingBag, TrendingUp, Activity } from 'lucide-react';
import { adminAPI, analyticsAPI } from '../../services/api';

const COLORS = ['#A8FF35', '#FF6B35', '#FFD600', '#0033FF', '#EC4899', '#A855F7'];

export default function AdminConsole() {
  const [overview, setOverview] = useState(null);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    adminAPI.overview().then(setOverview).catch(() => {});
    analyticsAPI.dashboard().then(setDashboard).catch(() => {});
  }, []);

  if (!overview || !dashboard) {
    return <div className="pt-32 text-center text-skoleom-lime animate-pulse">Loading admin console...</div>;
  }

  const s = dashboard.summary;
  const eventsData = Object.entries(dashboard.eventsByType || {}).map(([type, count]) => ({ name: type, count }));
  const topProductsData = (dashboard.topProducts || []).slice(0, 5).map((p) => ({
    name: p.product?.name?.slice(0, 18) || '?',
    sales: p.quantitySold,
  }));

  // Mock 7-day revenue trend
  const trend = Array.from({ length: 7 }).map((_, i) => ({
    day: `J${i + 1}`,
    revenue: Math.round((s.totalRevenue / 7) * (0.5 + Math.random())),
  }));

  return (
    <div className="pt-32 px-6 lg:px-10 max-w-[1600px] mx-auto pb-20">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
        <div>
          <p className="text-skoleom-lime uppercase tracking-widest font-bold text-xs mb-2">Monetizer Studio</p>
          <h1 className="display-text text-5xl md:text-6xl">Admin Console</h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-skoleom-lime/20 border border-skoleom-lime/40">
          <span className="w-2 h-2 rounded-full bg-skoleom-lime animate-pulse" />
          <span className="text-xs font-bold text-skoleom-lime uppercase">Real-time</span>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-10">
        {[
          { icon: Users, label: 'Utilisateurs', value: s.totalUsers, color: '#A8FF35' },
          { icon: Film, label: 'Contenus', value: s.totalContent, color: '#FF6B35' },
          { icon: Package, label: 'Produits', value: s.totalProducts, color: '#FFD600' },
          { icon: Sparkles, label: 'Capsules', value: s.totalCapsules, color: '#0033FF' },
          { icon: ShoppingBag, label: 'Commandes', value: s.totalOrders, color: '#EC4899' },
          { icon: TrendingUp, label: 'CA', value: `${s.totalRevenue} €`, color: '#A855F7' },
        ].map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-5 relative overflow-hidden"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-30" style={{ background: k.color }} />
            <k.icon size={20} className="mb-3" style={{ color: k.color }} />
            <div className="display-text text-2xl">{k.value}</div>
            <p className="text-xs text-white/50">{k.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-bold mb-1 flex items-center gap-2"><TrendingUp size={16} className="text-skoleom-lime" /> CA — 7 derniers jours</h3>
          <p className="text-xs text-white/50 mb-5">Tendance globale</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={trend}>
              <CartesianGrid stroke="#ffffff10" />
              <XAxis dataKey="day" stroke="#ffffff60" fontSize={11} />
              <YAxis stroke="#ffffff60" fontSize={11} />
              <Tooltip contentStyle={{ background: '#0A0A0A', border: '1px solid #ffffff20', borderRadius: 12 }} />
              <Line type="monotone" dataKey="revenue" stroke="#A8FF35" strokeWidth={3} dot={{ fill: '#A8FF35', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-bold mb-1 flex items-center gap-2"><Activity size={16} className="text-skoleom-orange" /> Événements par type</h3>
          <p className="text-xs text-white/50 mb-5">Capsule clicks, views, purchases…</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={eventsData.length ? eventsData : [{ name: 'No data', count: 1 }]} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={50}>
                {eventsData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0A0A0A', border: '1px solid #ffffff20', borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-bold mb-1 flex items-center gap-2"><Package size={16} className="text-skoleom-yellow" /> Top produits — Skoleom Pro KPI</h3>
          <p className="text-xs text-white/50 mb-5">Ventes par produit</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={topProductsData.length ? topProductsData : [{ name: 'No data', sales: 0 }]}>
              <CartesianGrid stroke="#ffffff10" />
              <XAxis dataKey="name" stroke="#ffffff60" fontSize={11} />
              <YAxis stroke="#ffffff60" fontSize={11} />
              <Tooltip contentStyle={{ background: '#0A0A0A', border: '1px solid #ffffff20', borderRadius: 12 }} />
              <Bar dataKey="sales" fill="#FF6B35" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent orders */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-bold mb-5 flex items-center gap-2"><ShoppingBag size={16} className="text-skoleom-lime" /> Commandes récentes</h3>
        {overview.recentOrders?.length === 0 ? (
          <p className="text-white/40 text-sm">Pas encore de commande</p>
        ) : (
          <div className="space-y-2">
            {overview.recentOrders?.map((o) => (
              <div key={o.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition">
                <code className="text-xs text-skoleom-lime">{o.id}</code>
                <span className="text-xs text-white/50 flex-1">{new Date(o.createdAt).toLocaleString('fr-FR')}</span>
                <span className="text-xs">{o.items.length} item(s)</span>
                <span className="font-bold text-skoleom-orange">{o.total.toFixed(2)} €</span>
                <span className="text-xs uppercase tracking-wide bg-skoleom-lime/20 text-skoleom-lime px-2 py-1 rounded-full font-bold">{o.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
