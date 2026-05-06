import { Download, Lock, Sparkles, Zap } from 'lucide-react';

export default function TechnologyPage() {
  return (
    <div className="pt-32">
      <section className="px-6 lg:px-10 max-w-[1600px] mx-auto py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-skoleom-orange uppercase tracking-widest font-bold text-xs mb-4">SeSync · La technologie</p>
            <h1 className="display-text text-5xl md:text-7xl mb-6">
              Connecté à plus de <span className="text-gradient">2 000 plateformes OTT</span> et <span className="text-gradient-warm">1 milliard de sites web</span>
            </h1>
            <ul className="space-y-4 mb-10 text-lg">
              <li className="flex items-start gap-3"><Sparkles className="text-skoleom-lime mt-1 shrink-0" size={20} /> Une expérience d'achat transparente directement dans les vidéos</li>
              <li className="flex items-start gap-3"><Zap className="text-skoleom-orange mt-1 shrink-0" size={20} /> Compatible avec vos marques et créateurs préférés</li>
              <li className="flex items-start gap-3"><Lock className="text-skoleom-yellow mt-1 shrink-0" size={20} /> Sécurisé et conforme au RGPD</li>
            </ul>
            <button className="btn-skoleom flex items-center gap-2"><Download size={18} /> Télécharger l'extension</button>
          </div>

          <div className="aspect-square rounded-3xl glass-strong p-12 grain-overlay relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-skoleom-orange/30 to-skoleom-lime/20" />
            <div className="relative grid grid-cols-3 gap-4 text-center">
              {['NETFLIX', 'Disney+', 'YouTube', 'Apple TV', 'prime video', 'TikTok', 'Instagram', 'Twitch', 'NIKE'].map((p) => (
                <div key={p} className="aspect-square glass rounded-2xl flex items-center justify-center text-xs font-bold">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Monetizer Studio */}
      <section className="px-6 lg:px-10 max-w-[1600px] mx-auto py-20 border-t border-white/10">
        <p className="text-skoleom-blue uppercase tracking-widest font-bold text-xs mb-4">Monetizer Studio®</p>
        <h2 className="display-text text-5xl md:text-7xl mb-8">
          L'outil de monétisation<br />le plus <span className="text-gradient">puissant au monde</span>
        </h2>
        <p className="text-xl text-white/70 max-w-3xl">
          ERP/DCM SaaS dédié à la gestion, monétisation et analyse des contenus vidéos interactifs. Connecté à +300 API. Contrôle total : ventes, audiences, campagnes, retargeting, performance produit.
        </p>
      </section>
    </div>
  );
}
