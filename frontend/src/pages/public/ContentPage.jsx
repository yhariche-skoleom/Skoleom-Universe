import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { contentAPI } from '../../services/api';

const FILTERS = ['Tous', 'film', 'series', 'lifestyle', 'action', 'drama'];

export default function ContentPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('Tous');

  useEffect(() => {
    contentAPI.list().then((d) => setItems(d.items));
  }, []);

  const filtered = filter === 'Tous' ? items : items.filter((i) => i.type === filter || i.category === filter);

  return (
    <div className="pt-32 px-6 lg:px-10 max-w-[1600px] mx-auto">
      <h1 className="display-text text-5xl md:text-7xl mb-2">
        Tout le <span className="text-gradient">contenu shoppable</span>
      </h1>
      <p className="text-white/60 mb-10">Films · Séries · Lifestyle · Tous shoppables grâce à SeSync.</p>

      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition capitalize ${
              filter === f
                ? 'bg-skoleom-lime text-black'
                : 'glass hover:bg-white/10'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {filtered.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 10) * 0.04 }}
          >
            <Link to={`/watch/${c.id}`} className="group block">
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-3">
                <img src={c.poster} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-skoleom-lime/90 text-black text-[10px] font-bold flex items-center gap-1">
                  <Sparkles size={10} /> {c.capsuleIds?.length || 0}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-bold text-sm">{c.title}</p>
                  <p className="text-xs text-white/60">{c.genres?.[0]} · {c.year}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/40">
                  <div className="w-16 h-16 rounded-full bg-skoleom-lime text-black flex items-center justify-center">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
