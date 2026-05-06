import { motion } from 'framer-motion';
import { Eye, ShoppingBag, MousePointerClick, Zap, Play, Sparkles } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="pt-32">
      <section className="px-6 lg:px-10 max-w-[1600px] mx-auto py-20 text-center">
        <p className="text-skoleom-orange uppercase tracking-widest font-bold text-xs mb-4">Comment ça marche</p>
        <h1 className="display-text text-6xl md:text-9xl mb-8">
          <span className="text-skoleom-lime">Watch.</span><br />
          <span className="text-skoleom-orange">Click.</span><br />
          <span className="text-gradient">Buy.</span>
          <sup className="text-2xl ml-2 text-skoleom-lime">®</sup>
        </h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          À l'intérieur de la vidéo. Au même moment. Sans friction.
        </p>
      </section>

      {/* 4 steps */}
      <section className="px-6 lg:px-10 max-w-[1600px] mx-auto py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: '01', icon: Eye, title: 'AI Recognition', desc: "Notre IA identifie produits, objets et moments à l'intérieur de tout contenu.", color: '#A8FF35' },
            { num: '02', icon: Sparkles, title: 'Smart Capsules', desc: 'Des capsules interactives apparaissent en temps réel, sans coupure.', color: '#FF6B35' },
            { num: '03', icon: MousePointerClick, title: 'One Tap', desc: 'Un clic. Pas de redirection. Pas de friction. Action instantanée.', color: '#FFD600' },
            { num: '04', icon: ShoppingBag, title: 'Buy in Context', desc: 'Achat finalisé sans quitter le contenu que vous aimez.', color: '#0033FF' },
          ].map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-3xl p-8 relative overflow-hidden card-hover"
            >
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30"
                style={{ background: step.color }}
              />
              <div
                className="display-text text-7xl opacity-10"
                style={{ color: step.color }}
              >
                {step.num}
              </div>
              <step.icon size={32} className="mb-6 -mt-12 relative" style={{ color: step.color }} />
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Demo CTA */}
      <section className="py-32 px-6 lg:px-10 max-w-5xl mx-auto text-center">
        <h2 className="display-text text-5xl md:text-7xl mb-8">
          Découvrez la <span className="text-gradient-warm">magie</span>
        </h2>
        <a href="/watch/content-paris-cafe" className="btn-skoleom inline-flex items-center gap-2">
          <Play size={18} fill="currentColor" /> Lancer la démo interactive
        </a>
      </section>
    </div>
  );
}
