import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Play, ArrowRight } from 'lucide-react';
import { contentAPI, ecosystemAPI } from '../../services/api';

/** Assets livrés dans `frontend/public/maquette/` */
const MQ = '/maquette';
const IMG_BANNIERE = `${MQ}/banniere.png`;
const IMG_BANNIERE_PUB = `${MQ}/banniere-pub.png`;
const IMG_HERO_HOMME = `${MQ}/hero-homme.png`;
const IMG_ECOSYSTEM = `${MQ}/ecosystem-portrait.png`;
const IMG_SKOLEOM_LOGO = `${MQ}/logo-skoleom.png`;
const IMG_LOGO_WTB = `${MQ}/logo-watch-touch-buy.png`;
const IMG_SESYNC = `${MQ}/sesync.png`;
const IMG_AUDIOVISUAL_STORE = `${MQ}/logo-audiovisual-store.png`;
const PLATFORM_CARD_LABELS = ['Netflix', 'Apple TV+', 'Disney+'];
const PLATFORM_CARD_ICONS = [`${MQ}/netflix.png`, `${MQ}/apple-tv.png`, `${MQ}/disney-plus.png`];

/** Bande OTT : logos (PNG officiels maquette + SVG dédiés) */
const OTT_MARQUEE_ITEMS = [
  { id: 'netflix', kind: 'img', src: `${MQ}/netflix.png`, alt: 'Netflix', h: 'h-7 md:h-8' },
  { id: 'disney', kind: 'img', src: `${MQ}/disney-plus.png`, alt: 'Disney+', h: 'h-8 md:h-9' },
  { id: 'prime', kind: 'img', src: `${MQ}/ott-prime-video.svg`, alt: 'Prime Video', h: 'h-6 md:h-7' },
  {
    id: 'youtube',
    kind: 'img',
    src: `${MQ}/ott-youtube.svg`,
    alt: 'YouTube',
    h: 'h-[36px] md:h-[42px]',
    max: 'max-w-[34px]',
  },
  { id: 'appletv', kind: 'img', src: `${MQ}/apple-tv.png`, alt: 'Apple TV+', h: 'h-7 md:h-8' },
  { id: 'dazn', kind: 'img', src: `${MQ}/ott-dazn.svg`, alt: 'DAZN', h: 'h-5 md:h-6' },
  { id: 'tiktok', kind: 'img', src: `${MQ}/ott-tiktok.svg`, alt: 'TikTok', h: 'h-6 md:h-7' },
  {
    id: 'twitch',
    kind: 'img',
    src: `${MQ}/ott-twitch.svg`,
    alt: 'Twitch',
    h: 'h-[36px] md:h-[42px]',
    max: 'max-w-[28px]',
  },
  { id: 'more', kind: 'text', label: '+2000 OTT' },
];

/** Affiches fixes colonnes 1 → 3 (remplaçables dans `public/maquette/`) */
const NOUVEAUTES_AFFICHES = [`${MQ}/affiche-1.png`, `${MQ}/affiche-2.png`, `${MQ}/affiche-3.png`];

/** Libellés courts (accessibilité) — alignés affiche 1 → 3 */
const NOUVEAUTES_PROGRAM_SUMMARIES = ['Stranger Things 5', 'Mayday', 'Avatar 3: Fire and Ash'];

/** Textes descriptifs au survol — alignés affiche 1 → 3 */
const NOUVEAUTES_PROGRAM_DESCRIPTIONS = [
  "La cinquième saison de Stranger Things, série télévisée américaine de science-fiction et d'horreur, officiellement intitulée Stranger Things 5, est composée de 8 épisodes.",
  "La mission de reconnaissance du lieutenant Troy Brennan au-dessus du territoire soviétique tourne mal, l'obligeant à atterrir en catastrophe et à survivre dans la nature russe tout en évitant d'être capturé ou secouru.",
  "Aux prises avec le chagrin après la mort de Neteyam, la famille de Jake et Neytiri rencontre une nouvelle tribu agressive : les Na'vi. Ce peuple des cendres est dirigé par le fougueux Varang, alors que le conflit sur Pandora s'intensifie.",
];

/** Boutiques audiovisuelles — placer les fichiers dans `public/maquette/` */
const IMG_SESPORTS_CARD_LOGO = `${MQ}/sesports.png`;
const BOUTIQUE_CARD_BACKGROUNDS = [`${MQ}/jaune.png`, `${MQ}/vert-current.png`, `${MQ}/bleu.png`];

// Sites affichés dans le carrousel (les `href` pourront être remplacés par de vrais domaines externes)
const BOUTIQUE_SITES = [
  {
    id: 'sesports',
    label: 'SeSports',
    keywords: ['sport', 'sesports'],
    href: '/store/sesports',
    bgSrc: BOUTIQUE_CARD_BACKGROUNDS[0],
  },
  {
    id: 'audiovisual',
    label: 'Audiovisual Store',
    keywords: ['ott', 'audiovisual', 'video'],
    href: '/stores',
    bgSrc: BOUTIQUE_CARD_BACKGROUNDS[1],
  },
  {
    id: 'marketing-pro',
    label: 'Marketing Pro',
    keywords: ['market', 'marketing', 'pro'],
    href: '/business',
    bgSrc: BOUTIQUE_CARD_BACKGROUNDS[2],
  },
];

const VIMEO_EMBED_SRC = 'https://player.vimeo.com/video/1080109629?h=020c7975ac';

/** Marques section pilule violette : Nike, Adidas, puis Gulf (×10 comme maquette) */
const AUDVIS_BRANDS_ROW_A = [
  { id: 'nike', name: 'Nike', logoSrc: `${MQ}/brand-nike.svg` },
  { id: 'adidas', name: 'Adidas', logoSrc: `${MQ}/brand-adidas.svg` },
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `gulf-a-${i}`,
    name: 'Gulf',
    logoSrc: `${MQ}/brand-gulf.svg`,
  })),
];
const AUDVIS_BRANDS_ROW_B = Array.from({ length: 6 }, (_, i) => ({
  id: `gulf-b-${i}`,
  name: 'Gulf',
  logoSrc: `${MQ}/brand-gulf.svg`,
}));

/** Une seule ligne défilante : Nike, Adidas, Gulf ×… */
const AUDVIS_BRANDS_ALL = [...AUDVIS_BRANDS_ROW_A, ...AUDVIS_BRANDS_ROW_B];

const HOW_STEPS = [
  {
    step: '01',
    iconSrc: `${MQ}/icone-oeil.png`,
    title: 'AI RECOGNITION',
    desc: 'Our AI identifies products, objects and moments inside any content.',
  },
  {
    step: '02',
    iconSrc: `${MQ}/icone-sac.png`,
    title: 'SMART CAPSULES',
    desc: 'Interactive capsules appear in real-time, seamlessly.',
  },
  {
    step: '03',
    iconSrc: `${MQ}/icone-touch-cap.png`,
    title: 'ONE TAP',
    desc: 'You click. No redirection. No friction. Just instant action.',
  },
  {
    step: '04',
    iconSrc: `${MQ}/icone-caddie.png`,
    title: 'BUY IN CONTEXT',
    desc: 'Complete your purchase without leaving the content you love.',
  },
];

const PDF_SUBLINE = 'pages Audiovisual Store par boutique.';

function BtnPrimary({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition hover:bg-skoleom-lime active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function BtnGhost({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-skoleom-gray-800 px-8 py-3.5 text-sm font-semibold text-white/95 shadow-sm transition hover:border-white/18 hover:bg-skoleom-gray-700 hover:text-white active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [stats, setStats] = useState(null);
  const [heroVideoOpen, setHeroVideoOpen] = useState(false);
  const heroVideoPanelRef = useRef(null);
  const [boutiqueQuery, setBoutiqueQuery] = useState('');
  const [boutiqueOpen, setBoutiqueOpen] = useState(false);
  const boutiqueCarouselRef = useRef(null);

  useEffect(() => {
    contentAPI.featured().then(setFeatured).catch(() => {});
    ecosystemAPI.stats().then(setStats).catch(() => {});
  }, []);

  useEffect(() => {
    if (!heroVideoOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setHeroVideoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [heroVideoOpen]);

  useEffect(() => {
    const el = boutiqueCarouselRef.current;
    if (!el) return undefined;

    const reduceMotion =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let paused = false;
    let rafId = 0;

    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('touchstart', onEnter, { passive: true });
    el.addEventListener('touchend', onLeave, { passive: true });

    const tick = () => {
      if (!paused) {
        const half = el.scrollWidth / 2;
        if (half > el.clientWidth + 24) {
          el.scrollLeft += 0.55; // scroll constant, doux
          if (el.scrollLeft >= half - 2) el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('touchstart', onEnter);
      el.removeEventListener('touchend', onLeave);
    };
  }, []);

  const featuredRow = featured.slice(0, 3);

  const statOtt = stats?.ottPlatforms ?? '+2000';

  const ottMarqueeTrack = [...OTT_MARQUEE_ITEMS, ...OTT_MARQUEE_ITEMS];
  const boutiqueMatches = BOUTIQUE_SITES.filter((s) => {
    const q = boutiqueQuery.trim().toLowerCase();
    if (!q) return false;
    return (
      s.label.toLowerCase().includes(q) ||
      (s.keywords ?? []).some((k) => String(k).toLowerCase().includes(q))
    );
  }).slice(0, 6);

  return (
    <>
      {/* ─ PDF planche 1 — Hero 50/50 + séparateur vertical + bande OTT ─ */}
      <section className="relative min-h-[calc(100vh-6rem)] bg-black pt-[7.0rem] lg:min-h-[calc(100vh-8rem)] lg:pt-[8.05rem]">
        <div className="pointer-events-none absolute inset-0 z-0">
          <img src={IMG_BANNIERE} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[min(72vh,calc(100vh-14rem))] max-w-[1600px] flex-col justify-center px-6 py-14 lg:py-20 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid w-full items-start gap-10 lg:grid-cols-2 lg:items-end lg:gap-12 xl:gap-16"
          >
            <div className="relative max-w-3xl">
              <img
                src={IMG_SKOLEOM_LOGO}
                alt="Skoleom"
                className="mb-8 h-14 w-auto max-w-[220px] object-contain object-left lg:h-[4.5rem]"
              />

              <h1 className="mb-6 font-display text-4xl font-normal leading-[1.05] tracking-tight text-white md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
                Découvrez l&apos;écosystème mondial de Skoleom Group
              </h1>

              <p className="mb-8 max-w-xl font-sans text-base leading-snug text-white/80 md:text-lg">
                Skoleom Group révolutionne{' '}
                <span className="font-semibold text-white">l&apos;économie digitale</span> en permettant l&apos;achat instantané
                au cœur des contenus audiovisuels. Connectée à plus de{' '}
                <span className="font-semibold text-white">2000 plateformes OTT</span> et à{' '}
                <span className="font-semibold text-white">des milliards de sites web</span>, notre technologie transforme
                chaque écran en point de vente interactif.
              </p>

              <div className="mb-10 flex flex-wrap gap-4 lg:mb-12">
                <BtnPrimary>
                  <Download size={18} strokeWidth={2.25} aria-hidden />
                  Télécharger l&apos;extension
                </BtnPrimary>
                <BtnGhost
                  onClick={() => setHeroVideoOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={heroVideoOpen}
                >
                  <Play size={16} fill="currentColor" className="opacity-90" aria-hidden />
                  Lire la vidéo
                </BtnGhost>
              </div>

              <div className="max-w-xl space-y-0 font-sans text-sm font-semibold uppercase leading-[1.06] tracking-wide text-white md:text-base lg:ml-auto lg:text-right lg:text-lg">
                <p>CHAQUE VIDÉO DEVIENT UN VÉRITABLE MAGASIN IMMERSIF :</p>
                <p className="text-white/70 leading-[1.06]">
                  UNE EXPÉRIENCE FLUIDE, ÉLÉGANTE ET INTERACTIVE,
                  <br />
                  OÙ L&apos;ON DÉCOUVRE, TOUCHE ET ACHÈTE INSTANTANÉMENT CE QUE L&apos;ON VOIT.
                </p>
              </div>

              <div className="mt-10 flex justify-center lg:hidden">
                <img
                  src={IMG_LOGO_WTB}
                  alt="Watch. Touch. Buy."
                  className="h-auto w-full max-w-[min(100%,320px)] object-contain"
                />
              </div>
            </div>

            <div className="relative hidden lg:flex lg:justify-end lg:pb-2 lg:pr-2 xl:pr-6">
              <img
                src={IMG_LOGO_WTB}
                alt="Watch. Touch. Buy."
                className="h-auto w-full max-w-[min(100%,540px)] translate-y-4 object-contain object-center drop-shadow-[0_20px_60px_rgba(0,0,0,0.45)] xl:translate-y-6"
              />
            </div>
          </motion.div>
        </div>

        {/* Bande OTT — défilement infini (marquee) */}
        <div className="border-t border-white/10 bg-black py-5">
          <div className="mx-auto relative max-w-[1600px] px-6 lg:px-10">
            <div className="w-full overflow-hidden py-4">
              <div className="mx-auto flex w-max items-center gap-14 whitespace-nowrap marquee-track md:gap-20">
                {ottMarqueeTrack.map((item, i) =>
                  item.kind === 'text' ? (
                    <span
                      key={`${item.id}-${i}`}
                      className="shrink-0 origin-center font-display text-lg font-bold tracking-wider text-white/35 scale-[1.2] md:text-xl"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <img
                      key={`${item.id}-${i}`}
                      src={item.src}
                      alt={item.alt}
                      className={`${item.h} ${item.max ?? ''} w-auto shrink-0 origin-center object-contain object-center opacity-[0.38] scale-[1.2]`}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal vidéo hero — plein écran, sans rechargement */}
      {heroVideoOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Vidéo Skoleom"
          onPointerDown={(e) => {
            // Ferme quand on clique en dehors du panneau vidéo (même si le target est un child full-screen)
            const panel = heroVideoPanelRef.current;
            if (panel && panel.contains(e.target)) return;
            e.preventDefault();
            setHeroVideoOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setHeroVideoOpen(false)}
            className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            Fermer
          </button>

          <div className="absolute inset-0 flex items-center justify-center px-4 py-16 md:px-10">
            <div
              ref={heroVideoPanelRef}
              className="h-full w-full max-w-[min(1400px,96vw)]"
            >
              <div className="h-full w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
                <iframe
                  title="vimeo-player-hero"
                  src={`${VIMEO_EMBED_SRC}${VIMEO_EMBED_SRC.includes('?') ? '&' : '?'}autoplay=1&muted=0`}
                  className="h-full w-full border-0"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─ Bloc « boutiques officielles » : affiché au survol du lien dans le header (style Apple) ─ */}

      {/* ─ PDF planche 3 ─ */}
      <section className="bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <h2 className="font-display text-[clamp(2.75rem,11vw,10rem)] uppercase leading-[0.9] tracking-tight md:text-[clamp(3.25rem,9.5vw,11rem)]">
            <span className="text-skoleom-lime">Bienvenue dans le </span>
            <br />
            <span className="text-skoleom-lime">futur du </span>
            <span className="text-gradient">retail media</span>
            <br />
            <span className="text-skoleom-lime">et du </span>
            <span className="text-gradient">transmédia</span>
          </h2>
        </div>
      </section>

      {/* ─ PDF planche 4 — 50/50, cadre ouvert sur le label, overlay dentelé stylisé ─ */}
      <section className="border-t border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-0 overflow-visible px-0 lg:grid-cols-2 lg:px-6 xl:px-10">
          <div className="flex flex-col justify-center px-6 py-12 lg:px-10 lg:py-16">
            <p className="mb-6 bg-gradient-to-r from-skoleom-orange to-skoleom-lime bg-clip-text font-sans text-[13px] font-bold uppercase tracking-[0.26em] text-transparent md:text-sm lg:mb-7 lg:text-[0.95rem] xl:text-base">
              Comment marche Skoleom
            </p>
            <h2 className="mb-8 font-display text-4xl uppercase leading-[0.95] text-white md:text-6xl lg:text-7xl">
              Chaque moment.
              <br />
              Devient.
              <br />
              <span className="text-gradient-warm">Une opportunité.</span>
            </h2>
            <p className="mb-8 max-w-lg text-lg leading-[1.06] text-white/75">
              Skoleom détecte ce que vous regardez et rend achetable tout ce que vous voyez, dans une expérience
              interactive jamais conçue auparavant.
            </p>
            <Link to="/how-it-works" className="btn-ghost inline-flex w-fit items-center gap-2 rounded-full px-8 py-3.5">
              Découvrez la magie <ArrowRight size={16} aria-hidden />
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative isolate origin-center scale-[1.1] aspect-[4/5] min-h-[486px] overflow-visible lg:aspect-auto lg:min-h-[684px]"
          >
            {/* Halo lumineux externe (autour du cadre) */}
            <div className="pointer-events-none absolute -inset-40 z-0 opacity-100 blur-[90px]" aria-hidden>
              <div className="absolute inset-0 rounded-[3.5rem] bg-[radial-gradient(circle_at_50%_50%,rgba(168,255,53,0.55),transparent_62%)]" />
              <div className="absolute inset-0 rounded-[3.5rem] bg-[radial-gradient(circle_at_50%_55%,rgba(255,107,53,0.35),transparent_66%)]" />
            </div>

            <div className="absolute inset-0 z-10 overflow-hidden rounded-[1.25rem] ring-1 ring-white/[0.06] shadow-[0_30px_90px_-38px_rgba(0,0,0,0.95)] md:rounded-[1.6rem] lg:rounded-[1.9rem]">
              <img src={IMG_HERO_HOMME} alt="" className="absolute inset-0 h-full w-full object-cover" />

              {/* Ambiance interne très légère + vignette */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.10),transparent_48%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.10)_42%,rgba(0,0,0,0.55)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            </div>

            <div className="absolute inset-x-4 bottom-6 z-10 md:inset-x-8 md:bottom-10">
              <div
                className="relative rounded-lg bg-black/55 p-5 pt-6 backdrop-blur-md md:p-6"
                style={{
                  boxShadow: '0 22px 60px -28px rgba(0,0,0,0.85)',
                  clipPath:
                    'polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 10px) 100%, calc(100% - 28px) 100%, calc(100% - 36px) calc(100% - 8px), 12px 100%, 0 calc(100% - 10px))',
                }}
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {HOW_STEPS.map(({ step, iconSrc, title, desc }) => (
                    <div key={step} className="flex gap-3">
                      <img
                        src={iconSrc}
                        alt=""
                        className="mt-0.5 h-12 w-12 shrink-0 object-contain md:h-14 md:w-14"
                      />
                      <div>
                        <div className="font-display text-[11px] tracking-wide text-skoleom-orange">{step}</div>
                        <div className="font-display text-sm uppercase leading-tight tracking-wide text-white md:text-[15px]">
                          {title}
                        </div>
                        <p className="mt-1 font-sans text-[12px] leading-snug text-white/60 md:text-[13px]">
                          {desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─ PDF planche 5 — */}
      <section className="overflow-visible border-t border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] items-stretch gap-12 overflow-visible px-6 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:gap-10 xl:grid-cols-[minmax(0,40%)_minmax(0,60%)] xl:gap-12 lg:px-10">
          <div className="relative z-30 flex min-w-0 flex-col justify-center overflow-visible">
            <p className="mb-6 bg-gradient-to-r from-skoleom-orange to-skoleom-lime bg-clip-text font-sans text-[13px] font-bold uppercase tracking-[0.26em] text-transparent md:text-sm lg:mb-7 lg:text-[0.95rem] xl:text-base">
              Une expérience interactive
            </p>
            <img
              src={IMG_LOGO_WTB}
              alt="Watch. Touch. Buy."
              className="relative z-30 mb-6 max-h-[220px] w-auto max-w-full origin-left scale-[0.90] object-contain object-left md:max-h-[270px] lg:mb-7 lg:max-h-[min(330px,36vw)] lg:w-[min(148%,52rem)] lg:translate-x-6 lg:max-w-none xl:max-h-[min(370px,34vw)] xl:w-[min(142%,56rem)] xl:translate-x-8"
            />
            <p className="mb-7 text-lg leading-[1.06] text-white/90 md:text-lg">
              À l&apos;intérieur de la vidéo.
              <br />
              Au même moment.
              <br />
              Sans friction.
            </p>
            <Link to="/how-it-works" className="btn-ghost inline-flex w-fit items-center gap-2 rounded-full bg-skoleom-gray-700 px-8 py-3.5">
              Découvrez la magie <ArrowRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="relative z-10 flex min-h-0 min-w-0 flex-col overflow-visible self-center lg:h-full lg:self-stretch lg:pt-1">
            <div
              className="flex h-full min-h-[400px] flex-1 origin-center scale-[0.94525] -rotate-[3deg] flex-col rounded-[2.75rem] p-[8px] shadow-[0_32px_100px_-28px_rgba(255,107,53,0.5)] md:min-h-[480px] md:rounded-[2.85rem] md:p-[9px] lg:min-h-[min(580px,58vh)] lg:p-[10px] xl:min-h-[min(640px,62vh)] xl:rounded-[3rem] xl:p-[11px]"
              style={{
                background:
                  'linear-gradient(to top right, #FF6B35 0%, #ff823f 22%, #dfff4a 58%, #c4ff35 82%, #A8FF35 100%)',
              }}
            >
              <div className="flex min-h-0 flex-1 origin-center scale-[0.96] flex-col justify-center p-[5%] md:p-[5.5%] lg:p-[5%] xl:p-[4.5%]">
                <div className="flex min-h-0 flex-1 origin-center scale-[1.058] rotate-[3deg] flex-col items-center justify-center rounded-[2.35rem] bg-white p-3 md:rounded-[2.42rem] md:p-5 lg:rounded-[2.55rem] lg:p-4 xl:rounded-[2.65rem] xl:p-5">
                  <div className="aspect-video w-full max-w-none overflow-hidden rounded-xl bg-black shadow-inner ring-1 ring-black/10 md:rounded-2xl md:ring-black/8">
                    <iframe
                      title="vimeo-player"
                      src={VIMEO_EMBED_SRC}
                      className="h-full w-full border-0"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─ Écosystème Skoleom — composition alignée maquette ─ */}
      <section className="border-t border-white/10 bg-black py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:gap-y-0 xl:gap-x-10">
            {/* Colonne gauche : titre aligné sur le haut de l’image + texte / CTA en bas */}
            <div className="flex flex-col lg:col-span-4 lg:min-h-[min(88vh,940px)] lg:justify-between lg:pt-24 lg:pb-16 lg:pr-4">
              <header className="max-w-[26rem]">
                <p className="mb-5 bg-gradient-to-r from-skoleom-orange to-skoleom-lime bg-clip-text font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-transparent md:mb-6 md:text-xs lg:text-sm xl:text-[0.95rem]">
                  Un univers. Des possibilités multiples.
                </p>
                <h2 className="font-display text-[clamp(2.65rem,7.5vw,5.75rem)] uppercase leading-[0.86] tracking-tight text-white md:leading-[0.84]">
                  L&apos;écosystème
                  <br />
                  Skoleom
                </h2>
              </header>

              <div className="mt-6 flex max-w-[26rem] flex-col gap-7 lg:mt-0 lg:gap-8">
                <p className="font-sans text-[15px] leading-[1.55] text-white/88 md:text-base lg:text-[1.0625rem] lg:leading-[1.58]">
                  Skoleom détecte ce que vous regardez et rend achetable tout ce que vous voyez, dans une expérience
                  interactive jamais conçue auparavant.
                </p>
                <Link
                  to="/ecosystem"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-white/22 bg-skoleom-gray-900 px-8 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition hover:border-white/35 hover:bg-skoleom-gray-800"
                >
                  Découvrez la magie <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </div>

            {/* Portrait ~5 % plus petit (95 % × 95 %), aligné haut-droite ; overlays en absolute sur le bloc parent */}
            <div className="relative z-0 min-h-[440px] lg:col-span-8 lg:-ml-[6%] lg:min-h-[min(88vh,940px)] xl:-ml-[10%]">
              <div className="lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:justify-end lg:items-stretch lg:pt-0">
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative min-h-[440px] w-full overflow-visible rounded-[2rem] bg-black shadow-[0_36px_110px_-28px_rgba(0,0,0,0.92)] ring-1 ring-white/[0.06] lg:pointer-events-auto lg:h-full lg:min-h-0 lg:w-[94%] lg:max-w-none lg:flex-shrink-0 lg:rounded-none lg:rounded-tl-[3rem] lg:rounded-tr-[1.75rem] lg:rounded-br-[3rem] lg:rounded-bl-[1.75rem] before:pointer-events-none before:absolute before:-inset-[10px] before:rounded-[2.25rem] before:bg-[radial-gradient(circle_at_50%_50%,rgba(168,255,53,0.65),rgba(255,214,0,0.22),rgba(0,255,255,0.18),transparent_70%)] before:opacity-95 before:blur-[34px] lg:before:-inset-[14px] lg:before:rounded-none lg:before:rounded-tl-[3.25rem] lg:before:rounded-tr-[2rem] lg:before:rounded-br-[3.25rem] lg:before:rounded-bl-[2rem] after:pointer-events-none after:absolute after:inset-0 after:rounded-[2rem] after:ring-1 after:ring-white/[0.10] lg:after:rounded-none lg:after:rounded-tl-[3rem] lg:after:rounded-tr-[1.75rem] lg:after:rounded-br-[3rem] lg:after:rounded-bl-[1.75rem]"
                >
                  <div className="absolute inset-0 overflow-hidden rounded-[2rem] lg:rounded-none lg:rounded-tl-[3rem] lg:rounded-tr-[1.75rem] lg:rounded-br-[3rem] lg:rounded-bl-[1.75rem]">
                    <img
                      src={IMG_ECOSYSTEM}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover object-[center_14%] lg:object-top lg:object-center"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Carte stats orange — alignée coin haut-droite du portrait (~94 % largeur, calée à droite) */}
              <div className="relative z-20 mt-8 lg:absolute lg:right-0 lg:top-[5%] lg:mt-0 lg:w-[min(100%,310px)]">
                <div className="relative rounded-bl-[2rem] rounded-br-none rounded-tl-[1.25rem] rounded-tr-none bg-black px-6 py-7 pl-8 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)] lg:rounded-bl-[2.25rem] lg:rounded-tl-[1.5rem]">
                  <div
                    className="pointer-events-none absolute bottom-6 left-6 top-6 w-px rounded-full bg-gradient-to-b from-skoleom-lime via-skoleom-orange to-skoleom-lime"
                    aria-hidden
                  />
                  <div className="flex flex-col gap-8 pl-6">
                    <div className="flex gap-4">
                      <img src={`${MQ}/icone-play-orange.png`} alt="" className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14" />
                      <div className="min-w-0">
                        <div className="font-display text-4xl font-bold leading-none text-gradient md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
                          +10B
                        </div>
                        <p className="mt-2 font-sans text-xs leading-snug text-white/75 md:text-sm">{PDF_SUBLINE}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <img src={`${MQ}/icone-planete-orange.png`} alt="" className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14" />
                      <div className="min-w-0">
                        <div className="font-display text-4xl font-bold leading-none text-gradient md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
                          +10B
                        </div>
                        <p className="mt-2 font-sans text-xs leading-snug text-white/75 md:text-sm">{PDF_SUBLINE}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Carte stats lime — bord bas-gauche du portrait (≈ marge 6 % depuis la gauche de la colonne) */}
              <div className="relative z-20 mx-auto mt-8 max-w-[420px] lg:absolute lg:bottom-[10%] lg:left-[3%] lg:mx-0 lg:mt-0 lg:max-w-[min(100%,380px)]">
                <div className="relative rounded-[2rem] bg-black px-6 py-7 pl-8 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)]">
                  <div
                    className="absolute bottom-6 left-6 top-6 w-px rounded-full bg-gradient-to-b from-skoleom-lime via-skoleom-orange to-skoleom-lime"
                    aria-hidden
                  />
                  <div className="flex flex-col gap-8 pl-6">
                    <div className="flex gap-4">
                      <img src={`${MQ}/icone-bonhomme-vert.png`} alt="" className="h-11 w-11 shrink-0 object-contain md:h-[3.25rem] md:w-[3.25rem]" />
                      <div>
                        <div className="font-display text-4xl font-bold leading-none text-skoleom-lime md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
                          +10B
                        </div>
                        <p className="mt-2 font-sans text-xs leading-snug text-white/75 md:text-sm">{PDF_SUBLINE}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <img src={`${MQ}/icone-planete-verte.png`} alt="" className="h-11 w-11 shrink-0 object-contain md:h-[3.25rem] md:w-[3.25rem]" />
                      <div>
                        <div className="font-display text-4xl font-bold leading-none text-skoleom-lime md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
                          +10B
                        </div>
                        <p className="mt-2 font-sans text-xs leading-snug text-white/75 md:text-sm">{PDF_SUBLINE}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bloc +2000 / REAL TIME — sans cadre violet */}
              <div className="relative z-20 mt-8 text-right lg:absolute lg:bottom-10 lg:right-[4%] lg:mt-0 lg:px-5 lg:py-4">
                <div className="font-display text-6xl font-bold tracking-tight text-white lg:text-7xl xl:text-8xl">{statOtt}</div>
                <p className="mt-1 font-sans text-sm font-semibold text-white md:text-base">{PDF_SUBLINE}</p>
                <div className="mt-5 font-display text-4xl font-bold uppercase tracking-wide text-white lg:text-5xl xl:text-6xl">
                  REAL TIME
                </div>
                <p className="mt-1 font-sans text-sm font-semibold text-white md:text-base">{PDF_SUBLINE}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─ Bannière promo ─ */}
      <section className="border-t border-white/10 bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-[2.5rem] ring-1 ring-white/10 shadow-[0_30px_90px_-38px_rgba(0,0,0,0.95)]">
            <img src={IMG_BANNIERE_PUB} alt="" className="h-auto w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ─ PDF planche 7 — pilule SeSync + Nouveautés ; cartes avec slot logo plateforme ─ */}
      <section className="border-t border-white/10 bg-black py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <motion.div
            initial={{
              opacity: 0,
              x: -56,
              scale: 0.995,
              clipPath: 'inset(0 100% 0 0 round 999px)',
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
              clipPath: 'inset(0 0% 0 0 round 999px)',
            }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 inline-flex w-fit max-w-[min(100%,920px)] origin-left scale-[1.1] flex-wrap items-center gap-6 rounded-r-full rounded-l-none bg-gradient-to-r from-orange-500 to-red-600 py-5 pl-6 pr-10 shadow-[0_22px_70px_-28px_rgba(255,107,53,0.55)] -ml-6 md:-ml-8 md:gap-8 md:py-6 md:pl-8 md:pr-14 lg:-ml-10"
          >
            <img src={IMG_SESYNC} alt="Skoleom SeSync" className="h-14 w-auto shrink-0 object-contain md:h-16" />
            <div className="flex min-h-[54px] shrink items-center">
              <h2 className="font-display text-4xl uppercase text-white md:text-5xl lg:text-6xl">Nouveautés</h2>
            </div>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12 } },
            }}
          >
            {[0, 1, 2].map((i) => {
              const c = featuredRow[i];
              const platformLabel = PLATFORM_CARD_LABELS[i] ?? PLATFORM_CARD_LABELS[0];
              const programSummary = NOUVEAUTES_PROGRAM_SUMMARIES[i] ?? NOUVEAUTES_PROGRAM_SUMMARIES[0];
              const programDescription = NOUVEAUTES_PROGRAM_DESCRIPTIONS[i] ?? NOUVEAUTES_PROGRAM_DESCRIPTIONS[0];
              const to = c ? `/watch/${c.id}` : '/content';

              return (
                <motion.div
                  key={c?.id ?? `nouveaute-slot-${i}`}
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
                  }}
                >
                  <Link
                    to={to}
                    className="group mx-auto block w-[95%] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    aria-label={`${programSummary} — ${platformLabel}`}
                  >
                    <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10 bg-black">
                      <img
                        src={NOUVEAUTES_AFFICHES[i]}
                        alt=""
                        className="absolute inset-0 size-full object-cover object-center"
                      />
                      <img
                        src={PLATFORM_CARD_ICONS[i] ?? PLATFORM_CARD_ICONS[0]}
                        alt={platformLabel}
                        className="absolute left-4 top-4 z-20 h-auto max-h-11 w-auto max-w-[120px] origin-top-left scale-100 object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100"
                      />

                    {/* Dégradé sans translate : sinon il remonte au survol et laisse une bande vide en bas */}
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end">
                      <div
                        className="absolute inset-x-0 bottom-0 top-[42%] z-0 rounded-b-2xl rounded-t-2xl opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none group-hover:opacity-100 motion-reduce:opacity-100"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.88) 28%, rgba(0,0,0,0.62) 48%, rgba(0,0,0,0.28) 70%, rgba(0,0,0,0.06) 88%, transparent 100%)',
                        }}
                        aria-hidden
                      />

                      <div className="relative z-10 px-4 pb-4 pt-24">
                        <div className="flex translate-y-11 flex-col gap-2 transition-transform duration-500 ease-out motion-reduce:translate-y-0 group-hover:-translate-y-7">
                          <p className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] md:text-[15px] lg:text-base">
                            {platformLabel}
                          </p>
                          <p className="nouveautes-card-desc max-h-[11rem] overflow-y-auto overscroll-contain font-sans text-[13px] font-normal leading-relaxed text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.92)] opacity-0 translate-y-7 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 [-webkit-overflow-scrolling:touch] group-hover:opacity-100 group-hover:translate-y-0 md:max-h-[13rem] md:text-sm lg:text-[15px] lg:leading-snug">
                            {programDescription}
                          </p>
                        </div>
                      </div>
                    </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─ PDF planche 8 — ligne dégradée, titre centre, search à droite, 3 blocs ─ */}
      <section className="border-t border-white/10 bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <div
            className="mb-10 h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-red-500 via-skoleom-orange to-skoleom-lime opacity-90"
            aria-hidden
          />

          <div className="relative mb-12 px-2">
            <div className="mx-auto max-w-4xl pt-2 text-center lg:pt-6">
              <h2 className="font-display text-3xl uppercase md:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-r from-skoleom-orange to-skoleom-lime bg-clip-text text-transparent">
                  Découvrez nos Boutiques Audiovisuelles
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base text-white/78 md:text-lg">
                Un écosystème immersif. Plus de 50 web applications.
                <br />
                Une seule limite : vos envies.
              </p>
            </div>

            {/* Search (gros) — filtrage des sites Skoleom */}
            <div className="mx-auto mt-10 max-w-3xl">
              <div className="relative">
                <input
                  value={boutiqueQuery}
                  onChange={(e) => {
                    setBoutiqueQuery(e.target.value);
                    setBoutiqueOpen(true);
                  }}
                  onFocus={() => {
                    if (boutiqueQuery.trim()) setBoutiqueOpen(true);
                  }}
                  onBlur={() => {
                    window.setTimeout(() => setBoutiqueOpen(false), 120);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setBoutiqueOpen(false);
                  }}
                  placeholder="Rechercher un site Skoleom (ex: market, sport, ott...)"
                  className="w-full rounded-full border border-white/14 bg-skoleom-gray-800/80 px-6 py-4 pr-14 font-sans text-base text-white placeholder:text-white/35 shadow-[0_18px_60px_-32px_rgba(0,0,0,0.9)] outline-none backdrop-blur-md focus:border-skoleom-lime/60 focus:ring-1 focus:ring-skoleom-lime/30 md:text-lg"
                />
                <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-white/40">⌕</span>

                {boutiqueOpen && boutiqueMatches.length > 0 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-20 overflow-hidden rounded-2xl border border-white/10 bg-black/90 p-2 shadow-2xl backdrop-blur-xl">
                    {boutiqueMatches.map((s) => (
                      <a
                        key={s.id}
                        href={s.href}
                        className="block rounded-xl px-4 py-3 font-sans text-sm font-semibold text-white/90 transition hover:bg-white/10"
                        onMouseDown={(ev) => ev.preventDefault()}
                      >
                        {s.label}
                        <span className="ml-2 text-xs font-medium text-white/45">
                          {(s.keywords ?? []).slice(0, 3).join(' · ')}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div
            className="mb-12 h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-skoleom-lime via-skoleom-orange to-red-500 opacity-80"
            aria-hidden
          />

          {/* Carrousel (6 cartes) — duplication temporaire */}
          <motion.div
            ref={boutiqueCarouselRef}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="marquee-x-scroll overflow-x-auto overscroll-x-contain pb-3 [-webkit-overflow-scrolling:touch]"
          >
            <div className="flex w-max flex-nowrap gap-6">
              {[...BOUTIQUE_SITES, ...BOUTIQUE_SITES, ...BOUTIQUE_SITES, ...BOUTIQUE_SITES].map((site, i) => (
                  <a
                    key={`${site.id}-${i}`}
                    href={site.href}
                    className="group relative aspect-[3/4] w-[min(82vw,360px)] shrink-0 overflow-hidden rounded-[2.5rem] bg-black ring-1 ring-white/15 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-skoleom-lime focus-visible:ring-offset-2 focus-visible:ring-offset-black md:w-[calc((100vw-48px-80px)/3)] lg:w-[calc((min(1600px,100vw)-48px-80px)/3)]"
                    aria-label={`Skoleom — site ${i + 1}`}
                  >
                    <img
                      src={site.bgSrc}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" aria-hidden />

                    <img
                      src={IMG_SESPORTS_CARD_LOGO}
                      alt=""
                      className="pointer-events-none absolute left-5 top-5 z-10 h-auto w-[min(72%,200px)] max-h-[5.5rem] object-contain object-left-top drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:left-6 sm:top-6 sm:max-h-[6.25rem]"
                      loading="lazy"
                    />

                    <span className="pointer-events-none absolute bottom-6 left-1/2 z-10 min-w-[10rem] -translate-x-1/2 rounded-full bg-skoleom-yellow px-8 py-3 text-center font-sans text-sm font-bold text-black shadow-[0_12px_36px_-8px_rgba(0,0,0,0.65)] md:bottom-7 md:min-w-[11rem] md:py-3.5 md:text-base">
                      Explorer
                    </span>
                  </a>
                ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─ PDF planche 9 — pilule violette + grille cercles ─ */}
      <section className="border-t border-white/10 bg-black pb-28 pt-14 lg:pb-36">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <motion.div
            initial={{
              opacity: 0,
              x: -56,
              scale: 0.995,
              clipPath: 'inset(0 100% 0 0 round 999px)',
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
              clipPath: 'inset(0 0% 0 0 round 999px)',
            }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 inline-flex w-fit max-w-[min(100%,920px)] origin-left scale-[1.1] flex-wrap items-center gap-6 rounded-r-full rounded-l-none bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-500 py-5 pl-6 pr-10 shadow-[0_22px_70px_-28px_rgba(124,58,237,0.55)] -ml-6 md:-ml-8 md:gap-8 md:py-6 md:pl-8 md:pr-14 lg:-ml-10"
          >
            <img
              src={IMG_AUDIOVISUAL_STORE}
              alt="Skoleom Audiovisual Store Page"
              className="h-14 w-auto max-w-[min(100%,320px)] shrink-0 object-contain md:h-16"
            />
            <h3 className="font-display text-4xl uppercase text-white md:text-5xl lg:text-6xl">Nouveautés</h3>
          </motion.div>
        </div>

        <BrandMarqueeRow items={AUDVIS_BRANDS_ALL} ariaLabel="Marques partenaires" />
      </section>
    </>
  );
}

function BrandMarqueeRow({ items, ariaLabel, speedPxPerFrame = 0.42 }) {
  const scrollerRef = useRef(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const reduceMotion =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let rafId = 0;
    let pauseUntil = 0;

    const pause = (durationMs = 3800) => {
      pauseUntil = Math.max(pauseUntil, Date.now() + durationMs);
    };

    const tick = () => {
      const half = el.scrollWidth / 2;
      if (half > 24 && Date.now() >= pauseUntil) {
        el.scrollLeft += speedPxPerFrame;
        if (el.scrollLeft >= half - 2) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onWheel = () => pause();
    const onPointerDown = () => pause();
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('pointerdown', onPointerDown);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onPointerDown);
    };
  }, [items, speedPxPerFrame]);

  const doubled = [...items, ...items];

  return (
    <div
      ref={scrollerRef}
      className="marquee-x-scroll w-full overflow-x-auto overscroll-x-contain"
      aria-label={ariaLabel}
      role="region"
    >
      <div className="flex w-max flex-nowrap gap-x-10 pb-3 md:gap-x-12">
        {doubled.map((b, i) => (
          <BrandCircle key={`${b.id}-${i}`} name={b.name} logoSrc={b.logoSrc} />
        ))}
      </div>
    </div>
  );
}

function BrandCircle({ name, logoSrc }) {
  const isGulf = /gulf/i.test(name) || /brand-gulf/i.test(logoSrc);

  return (
    <div className="flex w-[104px] shrink-0 flex-col items-center gap-3 sm:w-[118px]">
      <div className="rounded-full bg-gradient-to-br from-[#faee21] via-[#6fe600] to-pink-500 p-[2px]">
        <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full bg-skoleom-gray-900 sm:h-[100px] sm:w-[100px]">
          <div className={isGulf ? 'h-full w-full p-0' : 'h-full w-full p-[10%] sm:p-[11%]'}>
            <img
              src={logoSrc}
              alt=""
              className={
                isGulf
                  ? 'h-full w-full object-cover'
                  : 'h-full w-full object-contain scale-[1.12]'
              }
            />
          </div>
        </div>
      </div>
      <span className="text-center text-xs font-medium text-white/88">{name}</span>
    </div>
  );
}
