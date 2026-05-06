import { motion } from 'framer-motion';

export function NewsPage() {
  const articles = [
    { date: '2026-04-12', cat: 'Innovation', title: 'Skoleom Group lance Monetizer Studio 2.0 avec 50+ nouvelles APIs', desc: "La nouvelle version intègre l'IA générative pour optimiser la monétisation des contenus en temps réel." },
    { date: '2026-03-28', cat: 'Partnership', title: "Partenariat stratégique avec Oracle pour l'infrastructure cloud souveraine", desc: 'Skoleom Cloud devient la première infrastructure souveraine européenne dédiée au retail media.' },
    { date: '2026-03-15', cat: 'Expansion', title: 'Skoleom Universe est désormais déployé dans 190 pays', desc: 'SeContent® franchit le cap des +250M de créateurs internationaux.' },
    { date: '2026-02-22', cat: 'Tech', title: 'Brevet déposé : reconnaissance IA temps réel dans flux OTT', desc: "Notre algorithme atteint 97% de précision sur l'identification produit." },
  ];

  return (
    <div className="pt-32 px-6 lg:px-10 max-w-[1600px] mx-auto pb-20">
      <h1 className="display-text text-5xl md:text-7xl mb-12">
        <span className="text-gradient">Actualités</span> Skoleom
      </h1>
      <div className="grid md:grid-cols-2 gap-6">
        {articles.map((a, i) => (
          <motion.article
            key={a.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-8 card-hover"
          >
            <div className="flex justify-between text-xs mb-4">
              <span className="text-skoleom-lime uppercase tracking-widest font-bold">{a.cat}</span>
              <span className="text-white/40">{a.date}</span>
            </div>
            <h2 className="text-2xl font-bold mb-3 leading-tight">{a.title}</h2>
            <p className="text-white/60">{a.desc}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="pt-32 px-6 lg:px-10 max-w-3xl mx-auto pb-20">
      <h1 className="display-text text-5xl md:text-7xl mb-6">
        <span className="text-gradient">Assistance</span>
      </h1>
      <p className="text-xl text-white/70 mb-10">Notre équipe est à votre disposition.</p>

      <form className="glass-strong rounded-2xl p-8 space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Message envoyé'); }}>
        {['Nom complet', 'Email', 'Sujet'].map((l) => (
          <div key={l}>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">{l}</label>
            <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skoleom-lime" />
          </div>
        ))}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">Message</label>
          <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skoleom-lime" />
        </div>
        <button className="btn-skoleom w-full">Envoyer</button>
      </form>

      <div className="mt-10 text-sm text-white/60 space-y-2">
        <p><strong className="text-white">Siège social :</strong> 42 Cours Pierre Vasseur, 91120 Palaiseau (Paris-Saclay), France</p>
        <p><strong className="text-white">RCS :</strong> Évry 939 506 796</p>
      </div>
    </div>
  );
}

export function BusinessPage() {
  return (
    <div className="pt-32 px-6 lg:px-10 max-w-[1600px] mx-auto pb-20">
      <p className="text-skoleom-orange uppercase tracking-widest font-bold text-xs mb-4">Pour les Pros</p>
      <h1 className="display-text text-5xl md:text-7xl mb-8">
        <span className="text-gradient">Monétisez</span> vos contenus.<br />
        <span className="text-gradient-warm">Maintenant.</span>
      </h1>
      <p className="text-xl text-white/70 max-w-3xl mb-12">
        Marques, créateurs, plateformes OTT, retailers : intégrez SeSync à vos contenus et transformez chaque vue en transaction.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Pour les Marques', desc: 'Distribuez vos produits dans des millions de vidéos. Mesurez chaque clic, chaque conversion.', cta: 'Devenir partenaire' },
          { title: 'Pour les Créateurs', desc: 'Monétisez votre audience. Recevez des reversements en temps réel sur chaque vente.', cta: 'Rejoindre' },
          { title: 'Pour les Plateformes', desc: 'Intégrez Skoleom Universe Engine à votre OTT. Augmentez vos revenus de 40%+.', cta: 'API SVE' },
        ].map((c) => (
          <div key={c.title} className="glass rounded-2xl p-8 card-hover">
            <h3 className="text-2xl font-bold mb-3">{c.title}</h3>
            <p className="text-white/60 mb-6">{c.desc}</p>
            <button className="btn-ghost text-sm">{c.cta}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
