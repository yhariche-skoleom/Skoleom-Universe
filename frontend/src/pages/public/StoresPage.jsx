import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { ecosystemAPI } from '../../services/api';

export default function StoresPage() {
  const [brands, setBrands] = useState([]);
  const [units, setUnits] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    ecosystemAPI.brands().then(setBrands);
    ecosystemAPI.businessUnits().then((d) => setUnits(d.items));
  }, []);

  const stores = units.filter((u) => u.category !== 'satellite');
  const filtered = q
    ? [...brands, ...stores].filter((b) =>
        b.name.toLowerCase().includes(q.toLowerCase())
      )
    : null;

  return (
    <div className="pt-32 px-6 lg:px-10 max-w-[1600px] mx-auto">
      {/* Hero */}
      <section className="text-center py-12">
        <h1 className="display-text text-5xl md:text-7xl mb-6">
          <span className="text-gradient">Découvrez nos</span><br />
          <span className="text-gradient-warm">Boutiques Audiovisuelles</span>
        </h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          Un écosystème immersif. Plus de 50 web applications. Une seule limite : vos envies.
        </p>

        <div className="max-w-md mx-auto mt-10 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a store or brand..."
            className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-3.5 focus:outline-none focus:border-skoleom-lime"
          />
        </div>
      </section>

      {/* Store cards */}
      <section className="py-12">
        <h2 className="text-2xl font-bold mb-6 text-skoleom-orange uppercase tracking-wider">Boutiques officielles</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {(filtered || stores).map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.04 }}
            >
              <Link
                to={`/store/${s.id}`}
                className="block aspect-[3/4] rounded-3xl relative overflow-hidden card-hover group"
                style={{ background: `linear-gradient(135deg, ${s.color}40 0%, ${s.color}10 100%)`, border: `1px solid ${s.color}30` }}
              >
                <div className="absolute inset-0 bg-noise opacity-20" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="text-5xl">{s.icon || s.logo || '🏬'}</div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">{s.name}</h3>
                    {s.tagline && <p className="text-xs text-white/60">{s.tagline}</p>}
                  </div>
                </div>
                <div
                  className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition"
                  style={{ background: s.color }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brands grid */}
      <section className="py-12">
        <h2 className="text-2xl font-bold mb-6 text-skoleom-lime uppercase tracking-wider">Marques disponibles</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {brands.map((b) => (
            <div key={b.id} className="aspect-square rounded-full glass flex flex-col items-center justify-center hover:scale-110 transition cursor-pointer">
              <div className="text-3xl mb-1">{b.logo}</div>
              <p className="text-xs font-semibold">{b.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
