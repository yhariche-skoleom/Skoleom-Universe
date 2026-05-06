import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ecosystemAPI } from '../../services/api';

const SECTIONS = [
  { key: 'satellites', title: 'Satellites Stratégiques', subtitle: 'Les piliers structurels du groupe', count: '6 sociétés' },
  { key: 'platformInc', title: 'Skoleom Platform Inc.', subtitle: 'Head Office Retail Media', count: '15 Business Units' },
  { key: 'nexusPark', title: 'Skoleom Nexus Park', subtitle: 'Head Office Transmédia', count: '9+ Business Units' },
];

export default function EcosystemPage() {
  const [grouped, setGrouped] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    ecosystemAPI.businessUnits().then((d) => setGrouped(d.grouped));
    ecosystemAPI.stats().then(setStats);
  }, []);

  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 lg:px-10 max-w-[1600px] mx-auto py-20">
        <p className="text-skoleom-orange uppercase tracking-widest font-bold text-xs mb-4">Le groupe</p>
        <h1 className="display-text text-6xl md:text-8xl mb-8">
          <span className="text-gradient">L'écosystème mondial</span><br />
          <span className="text-white">Skoleom Group</span>
        </h1>
        <p className="text-xl text-white/70 max-w-3xl">
          Premier groupe de Retail Media et de Transmédia au monde. Plus qu'un écosystème : une révolution.
        </p>
      </section>

      {/* Stats grid */}
      {stats && (
        <section className="px-6 lg:px-10 max-w-[1600px] mx-auto py-16 border-y border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: stats.capital, lbl: 'de capital social' },
              { val: stats.collaborators, lbl: 'collaborateurs mondiaux' },
              { val: stats.productsIntegrated, lbl: "produits dans l'algorithme" },
              { val: stats.businessUnits, lbl: 'Business Units' },
              { val: stats.creators, lbl: 'créateurs internationaux' },
              { val: stats.partnerBrands, lbl: 'marques partenaires' },
              { val: stats.countries, lbl: 'pays · SeContent® mondial' },
              { val: stats.intellectualProperties, lbl: 'propriétés intellectuelles' },
            ].map((s, i) => (
              <motion.div
                key={s.lbl}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="display-text text-5xl text-gradient">{s.val}</div>
                <p className="text-xs text-white/50 mt-2">{s.lbl}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Business Units sections */}
      {grouped && SECTIONS.map((section) => (
        <section key={section.key} className="px-6 lg:px-10 max-w-[1600px] mx-auto py-24">
          <div className="flex items-baseline justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-skoleom-lime uppercase tracking-widest font-bold text-xs mb-2">{section.count}</p>
              <h2 className="display-text text-4xl md:text-6xl">{section.title}</h2>
              <p className="text-white/60 mt-2">{section.subtitle}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped[section.key].map((bu, i) => (
              <motion.div
                key={bu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="glass rounded-2xl p-7 card-hover relative overflow-hidden group"
              >
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-30 blur-3xl group-hover:opacity-50 transition-opacity"
                  style={{ background: bu.color }}
                />
                <div className="relative">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-2xl"
                    style={{ background: `${bu.color}20`, border: `1px solid ${bu.color}40` }}
                  >
                    {bu.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{bu.name}</h3>
                  <p className="text-xs uppercase tracking-wider mb-3 font-semibold" style={{ color: bu.color }}>
                    {bu.tagline}
                  </p>
                  <p className="text-sm text-white/60 leading-relaxed">{bu.description}</p>
                  {bu.mission && (
                    <p className="text-xs text-skoleom-lime/80 italic mt-4 pt-4 border-t border-white/10">
                      Mission : {bu.mission}
                    </p>
                  )}
                  <div className="mt-5 flex items-center gap-1 text-xs text-white/40 group-hover:text-skoleom-lime transition">
                    En savoir plus <ArrowRight size={12} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      ))}

      {/* Final tagline */}
      <section className="py-32 text-center px-6">
        <h2 className="display-text text-4xl md:text-6xl text-gradient max-w-4xl mx-auto">
          Plus qu'un écosystème.<br />Une révolution.
        </h2>
      </section>
    </div>
  );
}
