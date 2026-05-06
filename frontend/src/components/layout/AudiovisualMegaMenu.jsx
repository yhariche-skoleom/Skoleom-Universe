import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { STORE_LINKS } from '../../constants/storeLinks';

const STAT_BLOCKS = [
  { num: '+100', label: 'pages Audiovisual Store par boutique' },
  { num: '+25K', label: 'contenus par mois provenant des plus grandes plateformes' },
  { num: '+625K', label: 'produits et services intégrés par mois dans les vidéos' },
];

export default function AudiovisualMegaMenu({ open, topPx, onMouseEnter, onMouseLeave }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed left-0 right-0 z-[49] box-border w-full min-w-0 border-b border-white/10 bg-black shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
          style={{ top: topPx }}
          role="region"
          aria-label="Boutiques audiovisuelles officielles"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          {/* Pleine largeur viewport ; contenu centré max-w */}
          <div className="mx-auto grid min-h-[40vh] w-full max-h-[min(75vh,calc(100dvh-6rem))] max-w-[1600px] gap-12 overflow-y-auto px-6 py-12 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-12 lg:px-12 lg:py-16 xl:gap-x-20 xl:py-20">
            <div className="lg:col-span-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                Un univers de plateformes interactives dédié
              </p>
              <h2 className="mb-6 font-display text-4xl uppercase leading-[0.92] md:text-5xl lg:text-[3.25rem]">
                <span className="text-gradient-vertical">
                  Découvrez toutes nos boutiques audiovisuelles officielles
                </span>
              </h2>
              <Link
                to="/business"
                className="group inline-flex max-w-xl items-start gap-2 text-xs font-medium leading-relaxed text-skoleom-blue-light underline-offset-4 hover:underline md:text-[13px]"
              >
                <span>
                  Téléchargez l&apos;outil idéal pour rendre vos contenus interactifs et permettre l&apos;achat
                  directement dans vos contenus, sur n&apos;importe quel support.
                </span>
                <ArrowRight size={14} className="mt-0.5 shrink-0 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>

            <div className="border-l border-transparent lg:col-span-3 lg:border-white/10 lg:pl-8">
              <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-skoleom-lime">
                Explorez
              </span>
              <nav className="flex max-h-[min(52vh,420px)] flex-col gap-3 overflow-y-auto pr-2 lg:max-h-none lg:gap-3.5">
                {STORE_LINKS.map(({ label, to, highlight }) => (
                  <Link
                    key={label}
                    to={to}
                    className={`text-xl font-semibold transition md:text-2xl ${
                      highlight ? 'text-skoleom-orange' : 'text-white hover:text-skoleom-lime'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="relative flex flex-col gap-8 lg:col-span-4 lg:pl-4">
              <div
                className="absolute right-0 top-2 hidden h-[calc(100%-1rem)] w-px lg:block"
                style={{
                  background:
                    'linear-gradient(180deg, var(--skoleom-gradient-display-a), var(--skoleom-gradient-display-b), var(--skoleom-gradient-display-c))',
                }}
                aria-hidden
              />
              {STAT_BLOCKS.map((s) => (
                <div key={s.num}>
                  <div className="font-display text-5xl text-white md:text-6xl lg:text-7xl">{s.num}</div>
                  <p className="mt-2 max-w-xs text-sm text-white/55">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
