import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, Bell, User, Menu, X, LogOut, AlignJustify } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import AppleMegaMenu from './AppleMegaMenu';

const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/stores', label: 'Boutiques Audiovisuelles officielles', highlight: true },
  { to: '/how-it-works', label: 'Pour Tous' },
  { to: '/business', label: 'Pour les Pros' },
  { to: '/news', label: 'Actualités' },
  { to: '/technology', label: 'Évènements' },
  { to: '/ecosystem', label: 'Groupe' },
  { to: '/contact', label: 'Assistance' },
];

export default function Header() {
  const triggerRefs = useRef({});
  const megaCloseTimerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaVariant, setMegaVariant] = useState('stores');
  const [megaTopPx, setMegaTopPx] = useState(0);
  const { user, logout, isAdmin } = useAuth();
  const { count, setOpen } = useCart();
  const navigate = useNavigate();

  const updateMegaTopFromTrigger = (key) => {
    const el = triggerRefs.current?.[key];
    if (el) {
      setMegaTopPx(el.getBoundingClientRect().bottom);
    }
  };

  const openMega = (variantKey) => {
    if (megaCloseTimerRef.current) {
      clearTimeout(megaCloseTimerRef.current);
      megaCloseTimerRef.current = null;
    }
    setMegaVariant(variantKey);
    updateMegaTopFromTrigger(variantKey);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (megaCloseTimerRef.current) clearTimeout(megaCloseTimerRef.current);
    megaCloseTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
      megaCloseTimerRef.current = null;
    }, 180);
  };

  const keepMegaOpen = () => {
    if (megaCloseTimerRef.current) {
      clearTimeout(megaCloseTimerRef.current);
      megaCloseTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (!megaOpen) return undefined;
    const syncTop = () => updateMegaTopFromTrigger(megaVariant);
    syncTop();
    window.addEventListener('scroll', syncTop, true);
    window.addEventListener('resize', syncTop);
    return () => {
      window.removeEventListener('scroll', syncTop, true);
      window.removeEventListener('resize', syncTop);
    };
  }, [megaOpen, megaVariant]);

  useEffect(
    () => () => {
      if (megaCloseTimerRef.current) clearTimeout(megaCloseTimerRef.current);
    },
    [],
  );

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed left-0 right-0 top-0 z-50 overflow-visible bg-transparent"
      >
        {/* Fond assombri uniquement sur la barre du haut — pas sur la pilule des liens */}
        <div
          className={`transition-all duration-500 ${
            scrolled ? 'border-b border-white/10 bg-black/70 backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-6 lg:px-10">
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-3">
            <img
              src="/maquette/logo-skoleom-brand.png"
              alt="Skoleom"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Universe pill */}
          <Link
            to="/ecosystem"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium hover:bg-white/10 transition"
          >
            <AlignJustify size={14} className="text-skoleom-lime" />
            Skoleom Universe
          </Link>

          {/* Search */}
          <div className="relative hidden max-w-md flex-1 lg:block">
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-full border border-white/10 bg-skoleom-gray-800 py-2.5 pl-4 pr-11 text-sm text-white placeholder:text-white/35 focus:border-skoleom-lime/60 focus:outline-none focus:ring-1 focus:ring-skoleom-lime/40"
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/search?q=${encodeURIComponent(e.target.value)}`)}
            />
            <Search size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40" />
          </div>

          {/* Action icons */}
          <div className="flex items-center gap-2">
            <button className="relative rounded-full p-2.5 transition hover:bg-white/10" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-skoleom-orange" />
            </button>

            <button
              onClick={() => setOpen(true)}
              className="p-2.5 rounded-full hover:bg-white/10 transition relative"
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-skoleom-lime text-black text-[10px] font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate('/favorites')}
              className="p-2.5 rounded-full hover:bg-white/10 transition"
              aria-label="Favorites"
            >
              <Heart size={18} />
            </button>

            {/* User */}
            <div className="relative">
              <button
                onClick={() => (user ? setUserMenu((v) => !v) : navigate('/login'))}
                className="p-2.5 rounded-full hover:bg-white/10 transition flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-skoleom-lime to-skoleom-orange flex items-center justify-center text-black font-bold text-xs">
                  {user ? user.firstName?.[0]?.toUpperCase() : <User size={14} />}
                </div>
              </button>
              <AnimatePresence>
                {userMenu && user && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-3 w-64 glass-strong rounded-2xl p-2 shadow-2xl"
                  >
                    <div className="p-3 border-b border-white/10">
                      <div className="font-semibold text-sm">{user.firstName} {user.lastName}</div>
                      <div className="text-xs text-white/50">{user.email}</div>
                      {user.role === 'admin' && (
                        <div className="text-[10px] uppercase tracking-wider text-skoleom-lime mt-1 font-bold">Admin</div>
                      )}
                    </div>
                    {[
                      { to: '/dashboard', label: 'Mon Dashboard' },
                      { to: '/orders', label: 'Mes commandes' },
                      { to: '/favorites', label: 'Favoris' },
                      ...(isAdmin ? [{ to: '/admin', label: 'Admin Console' }] : []),
                    ].map((it) => (
                      <Link
                        key={it.to}
                        to={it.to}
                        onClick={() => setUserMenu(false)}
                        className="block px-3 py-2.5 rounded-xl hover:bg-white/10 text-sm transition"
                      >
                        {it.label}
                      </Link>
                    ))}
                    <button
                      onClick={() => { logout(); setUserMenu(false); navigate('/'); }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/10 text-sm flex items-center gap-2 text-skoleom-orange transition"
                    >
                      <LogOut size={14} /> Déconnexion
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2.5 rounded-full hover:bg-white/10">
              <Menu size={18} />
            </button>
          </div>
        </div>
        </div>

        {/* Pilule nav uniquement (sans wrapper nav externe) */}
        <div
          role="navigation"
          aria-label="Navigation principale"
          className="mx-auto mb-4 mt-1 hidden w-fit max-w-[min(calc(100vw-3rem),1600px)] flex-wrap items-center justify-center gap-1 rounded-full border border-white/10 bg-skoleom-gray-900 px-2 py-1.5 font-sans shadow-inner shadow-black/40 lg:flex"
        >
          {NAV.map((item) => {
            const variant =
              item.to === '/stores'
                ? 'stores'
                : item.to === '/how-it-works'
                  ? 'everyone'
                  : item.to === '/business'
                    ? 'pros'
                    : item.to === '/news'
                      ? 'news'
                      : item.to === '/technology'
                        ? 'events'
                        : item.to === '/ecosystem'
                          ? 'group'
                          : null;

            const isAssistance = item.to === '/contact';
            const wantsMega = !!variant && !isAssistance;
            const isMegaActive = megaOpen && megaVariant === variant;

            if (wantsMega) {
              return (
                <div
                  key={item.to}
                  ref={(el) => {
                    if (el) triggerRefs.current[variant] = el;
                  }}
                  className="relative"
                  onMouseEnter={() => openMega(variant)}
                  onMouseLeave={scheduleCloseMega}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      [
                        'block rounded-full px-3 py-2 text-center font-sans text-xs font-semibold tracking-wide transition-colors duration-200 xl:px-4 xl:text-sm',
                        isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white',
                        isMegaActive ? 'bg-white/10 text-white' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-center font-sans text-xs font-semibold tracking-wide transition xl:px-4 xl:text-sm ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </motion.header>

      {typeof document !== 'undefined' &&
        createPortal(
          <AppleMegaMenu
            open={megaOpen}
            variant={megaVariant}
            topPx={megaTopPx}
            onMouseEnter={keepMegaOpen}
            onMouseLeave={scheduleCloseMega}
          />,
          document.body,
        )}

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <img src="/maquette/logo-skoleom-brand.png" alt="Skoleom" className="h-9 w-auto object-contain" />
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-full hover:bg-white/10">
                <X size={20} />
              </button>
            </div>
            <nav className="p-6 space-y-2">
              {NAV.map((it) => (
                <Link
                  key={it.to}
                  to={it.to}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-white/5 py-4 font-sans text-xl font-semibold tracking-tight text-white md:text-2xl"
                >
                  {it.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
