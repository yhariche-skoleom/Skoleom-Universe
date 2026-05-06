import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { STORE_LINKS } from '../../constants/storeLinks';

const VARIANTS = {
  stores: {
    ariaLabel: 'Boutiques audiovisuelles officielles',
    kicker: 'Boutiques audiovisuelles',
    title: 'Découvrez toutes nos boutiques audiovisuelles officielles',
    ctaTo: '/stores',
    ctaText:
      "Accédez à l’ensemble des boutiques et explorez les univers interactifs (sport, mode, entertainment…).",
    linksTitle: 'Explorez',
    links: () => STORE_LINKS,
    stats: [
      { num: '+100', label: 'pages Audiovisual Store par boutique' },
      { num: '+25K', label: 'contenus par mois provenant des plus grandes plateformes' },
      { num: '+625K', label: 'produits et services intégrés par mois dans les vidéos' },
    ],
  },
  everyone: {
    ariaLabel: 'Pour tous',
    kicker: 'Pour tous',
    title: 'Comprendre Skoleom en 2 minutes',
    ctaTo: '/how-it-works',
    ctaText: "Découvrez le fonctionnement, la promesse, et l’expérience Watch. Touch. Buy.",
    linksTitle: 'Aller vers',
    links: () => [
      { label: 'Comment ça marche', to: '/how-it-works', highlight: true },
      { label: 'Boutiques', to: '/stores' },
      { label: 'Nouveautés', to: '/news' },
    ],
    stats: [
      { num: '1 tap', label: 'sans redirection' },
      { num: 'REAL TIME', label: 'capsules interactives' },
      { num: '+2000', label: 'plateformes OTT' },
    ],
  },
  pros: {
    ariaLabel: 'Pour les pros',
    kicker: 'Pour les pros',
    title: 'Rendez vos contenus instantanément achetables',
    ctaTo: '/business',
    ctaText:
      "Téléchargez l’outil idéal pour rendre vos contenus interactifs et permettre l’achat directement dans vos contenus.",
    linksTitle: 'Solutions',
    links: () => [
      { label: 'Offres & intégrations', to: '/business', highlight: true },
      { label: 'Technologie', to: '/technology' },
      { label: 'Évènements', to: '/technology' },
    ],
    stats: [
      { num: 'API', label: 'intégration rapide' },
      { num: 'SDK', label: 'expérience sur-mesure' },
      { num: 'ROI', label: 'suivi & performance' },
    ],
  },
  news: {
    ariaLabel: 'Actualités',
    kicker: 'Actualités',
    title: 'Nouveautés, sorties et tendances',
    ctaTo: '/news',
    ctaText: 'Suivez les dernières annonces Skoleom, les actus plateformes et les nouveautés du moment.',
    linksTitle: 'Découvrir',
    links: () => [
      { label: 'Dernières actus', to: '/news', highlight: true },
      { label: 'Boutiques', to: '/stores' },
      { label: 'Groupe', to: '/ecosystem' },
    ],
    stats: [
      { num: 'LIVE', label: 'annonces' },
      { num: 'Drops', label: 'nouveaux contenus' },
      { num: 'Trends', label: 'tendances' },
    ],
  },
  events: {
    ariaLabel: 'Évènements',
    kicker: 'Évènements',
    title: 'Rencontrez Skoleom en live',
    ctaTo: '/technology',
    ctaText: 'Conférences, lancements, démonstrations et partenariats — suivez nos prochains rendez-vous.',
    linksTitle: 'Accès rapide',
    links: () => [
      { label: 'Agenda', to: '/technology', highlight: true },
      { label: 'Pour les Pros', to: '/business' },
      { label: 'Groupe', to: '/ecosystem' },
    ],
    stats: [
      { num: 'IRL', label: 'démos' },
      { num: 'B2B', label: 'partenariats' },
      { num: 'Media', label: 'showcases' },
    ],
  },
  group: {
    ariaLabel: 'Groupe',
    kicker: 'Groupe',
    title: "Explorez l’écosystème Skoleom",
    ctaTo: '/ecosystem',
    ctaText: 'Découvrez nos unités, nos technologies et les possibilités offertes par Skoleom Universe.',
    linksTitle: 'Explorer',
    links: () => [
      { label: 'L’écosystème', to: '/ecosystem', highlight: true },
      { label: 'Pour les Pros', to: '/business' },
      { label: 'Actualités', to: '/news' },
    ],
    stats: [
      { num: 'Universe', label: 'produits & unités' },
      { num: 'AI', label: 'reconnaissance' },
      { num: 'Commerce', label: 'in-content' },
    ],
  },
};

export default function AppleMegaMenu({ open, topPx, variant, onMouseEnter, onMouseLeave }) {
  const v = VARIANTS[variant] ?? VARIANTS.stores;
  const links = v.links();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed left-0 right-0 z-[49] box-border w-full min-w-0 border-b border-white/10 bg-black shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
          style={{ top: topPx }}
          role="region"
          aria-label={v.ariaLabel}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className="mx-auto grid w-full max-w-[1600px] min-h-0 min-h-[40vh] max-h-[min(75vh,calc(100vh-6rem))] supports-[height:100dvh]:max-h-[min(75vh,calc(100dvh-6rem))] gap-12 overflow-hidden px-6 py-12 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-12 lg:px-12 lg:py-16 xl:gap-x-20 xl:py-20">
            <div className="lg:col-span-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                {v.kicker}
              </p>
              <h2 className="mb-7 font-display text-4xl uppercase leading-[0.92] md:text-5xl lg:text-[3.75rem] xl:text-[4.15rem]">
                <span className="text-gradient-vertical">{v.title}</span>
              </h2>
              <Link
                to={v.ctaTo}
                className="group inline-flex max-w-xl items-start gap-2 text-[13px] font-medium leading-relaxed text-skoleom-blue-light underline-offset-4 hover:underline md:text-sm"
              >
                <span>{v.ctaText}</span>
                <ArrowRight size={16} className="mt-0.5 shrink-0 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>

            <div className="border-l border-transparent lg:col-span-3 lg:border-white/10 lg:pl-8">
              <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-skoleom-lime">
                {v.linksTitle}
              </span>
              <nav className="flex max-h-[min(52vh,420px)] flex-col gap-3 overflow-y-auto pr-2 lg:max-h-none lg:gap-4">
                {links.map(({ label, to, highlight }) => (
                  <Link
                    key={`${to}-${label}`}
                    to={to}
                    className={`text-2xl font-semibold transition md:text-[1.75rem] ${
                      highlight ? 'text-skoleom-orange' : 'text-white hover:text-skoleom-lime'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="relative flex max-h-[min(52vh,520px)] min-h-0 flex-col gap-8 overflow-y-auto overscroll-contain pr-2 lg:col-span-4 lg:pl-4 lg:pr-0">
              <div
                className="absolute right-0 top-2 hidden h-[calc(100%-1rem)] w-px lg:block"
                style={{
                  background:
                    'linear-gradient(180deg, var(--skoleom-gradient-display-a), var(--skoleom-gradient-display-b), var(--skoleom-gradient-display-c))',
                }}
                aria-hidden
              />
              {v.stats.map((s) => (
                <div key={s.num}>
                  <div className="font-display text-6xl text-white md:text-7xl lg:text-8xl">{s.num}</div>
                  <p className="mt-2 max-w-xs text-sm text-white/55 md:text-[15px]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

