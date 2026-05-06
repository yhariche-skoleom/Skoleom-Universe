import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, X, ShoppingBag, Heart, Share2, Sparkles, ArrowLeft } from 'lucide-react';
import { contentAPI, capsuleAPI, analyticsAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function WatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [content, setContent] = useState(null);
  const [capsules, setCapsules] = useState([]);
  const [activeCapsules, setActiveCapsules] = useState([]);
  const [selectedCapsule, setSelectedCapsule] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();
  const { user } = useAuth();

  /* Load content + capsules */
  useEffect(() => {
    contentAPI.detail(id).then((data) => {
      setContent(data);
      setCapsules(data.capsules || []);
    }).catch(() => navigate('/'));
  }, [id, navigate]);

  /* Sync active capsules to playback time */
  useEffect(() => {
    const active = capsules.filter(
      (c) => currentTime >= c.timestamp && currentTime <= c.timestamp + c.duration
    );
    setActiveCapsules(active);
  }, [currentTime, capsules]);

  /* Auto-hide controls */
  useEffect(() => {
    if (!showControls) return;
    const t = setTimeout(() => setShowControls(false), 3500);
    return () => clearTimeout(t);
  }, [showControls, currentTime]);

  const togglePlay = useCallback(() => {
    if (!videoRef.current) return;
    if (playing) videoRef.current.pause();
    else videoRef.current.play().catch(() => {});
    setPlaying(!playing);
  }, [playing]);

  const handleCapsuleClick = useCallback(async (capsule) => {
    setSelectedCapsule(capsule);
    if (videoRef.current) videoRef.current.pause();
    setPlaying(false);
    capsuleAPI.click(capsule.id).catch(() => {});
    analyticsAPI.track({
      type: 'capsule_click',
      capsuleId: capsule.id,
      contentId: content?.id,
      productId: capsule.productId,
    });
  }, [content]);

  const handleBuyNow = useCallback(async () => {
    if (!selectedCapsule || !user) {
      navigate('/login', { state: { from: `/watch/${id}` } });
      return;
    }
    try {
      await addItem(selectedCapsule.productId, 1, selectedCapsule.id);
      setAddedToCart(true);
      setTimeout(() => {
        setAddedToCart(false);
        setSelectedCapsule(null);
        if (videoRef.current) {
          videoRef.current.play().catch(() => {});
          setPlaying(true);
        }
      }, 1800);
    } catch (e) { console.error(e); }
  }, [selectedCapsule, user, addItem, navigate, id]);

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-skoleom-lime animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 bg-black flex flex-col">
      {/* Top bar */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 z-30 p-6 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between"
          >
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 transition"
            >
              <ArrowLeft size={16} /> Retour
            </button>

            <div className="text-center">
              <div className="text-xs text-white/60 uppercase tracking-widest">Watch on Skoleom</div>
              <div className="font-bold">{content.title}</div>
            </div>

            <div className="flex gap-2">
              <button className="p-2.5 rounded-full glass hover:bg-white/10"><Heart size={16} /></button>
              <button className="p-2.5 rounded-full glass hover:bg-white/10"><Share2 size={16} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video player */}
      <div
        className="relative flex-1 flex items-center justify-center cursor-pointer"
        onClick={togglePlay}
        onMouseMove={() => setShowControls(true)}
      >
        <video
          ref={videoRef}
          src={content.videoUrl}
          poster={content.thumbnail}
          muted={muted}
          className="w-full h-full object-contain"
          onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.target.duration)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        {/* CAPSULES OVERLAY (the magic) */}
        <AnimatePresence>
          {activeCapsules.map((cap) => (
            <motion.button
              key={cap.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 15 }}
              onClick={(e) => {
                e.stopPropagation();
                handleCapsuleClick(cap);
              }}
              className="absolute z-20 group"
              style={{ left: `${cap.position.x}%`, top: `${cap.position.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              {/* Pulsing ring */}
              <span className="absolute inset-0 -m-2 rounded-full bg-skoleom-lime/40 animate-ping" />
              <span className="absolute inset-0 -m-1 rounded-full bg-skoleom-lime/60 animate-pulse" />

              {/* Capsule card */}
              <div className="relative glass-strong rounded-2xl p-3 pr-5 flex items-center gap-3 hover:scale-105 transition shadow-2xl border border-skoleom-lime/40">
                {cap.product?.image && (
                  <img src={cap.product.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                )}
                <div className="text-left">
                  <p className="text-[10px] text-skoleom-lime uppercase tracking-wider font-bold">{cap.product?.brand}</p>
                  <p className="font-bold text-sm whitespace-nowrap">{cap.product?.name}</p>
                  <p className="text-skoleom-orange font-bold text-xs">{cap.product?.price?.toFixed(2)} €</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-skoleom-lime text-black flex items-center justify-center group-hover:rotate-12 transition">
                  <ShoppingBag size={14} />
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>

        {/* Center play button */}
        <AnimatePresence>
          {!playing && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-24 h-24 rounded-full bg-skoleom-lime/90 text-black flex items-center justify-center shadow-2xl">
                <Play size={36} fill="currentColor" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 left-0 right-0 z-30 p-6 bg-gradient-to-t from-black/90 to-transparent"
          >
            {/* Capsule timeline indicators */}
            <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden mb-3 cursor-pointer" onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = (e.clientX - rect.left) / rect.width;
              if (videoRef.current) videoRef.current.currentTime = ratio * duration;
            }}>
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-skoleom-lime to-skoleom-orange"
                style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
              />
              {capsules.map((cap) => (
                <div
                  key={cap.id}
                  className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-skoleom-yellow border border-black"
                  style={{ left: `${(cap.timestamp / duration) * 100}%` }}
                  title={`Capsule: ${cap.label}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button onClick={togglePlay} className="text-white">
                {playing ? <Pause size={22} /> : <Play size={22} fill="currentColor" />}
              </button>
              <button onClick={() => setMuted(!muted)} className="text-white">
                {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <span className="text-xs text-white/70 font-mono">{fmt(currentTime)} / {fmt(duration)}</span>

              <div className="flex-1" />

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-skoleom-lime/20 border border-skoleom-lime/40">
                <Sparkles size={12} className="text-skoleom-lime" />
                <span className="text-xs font-bold text-skoleom-lime">{capsules.length} capsules shoppables</span>
              </div>

              <button
                onClick={() => videoRef.current?.requestFullscreen?.()}
                className="text-white"
              >
                <Maximize size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRODUCT MODAL (when capsule clicked) */}
      <AnimatePresence>
        {selectedCapsule && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedCapsule(null)}
            />
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 28 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl"
            >
              <div className="glass-strong rounded-t-[2rem] p-8 grain-overlay">
                <div className="flex justify-between mb-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-skoleom-lime/20 border border-skoleom-lime/40">
                    <span className="w-2 h-2 rounded-full bg-skoleom-lime animate-pulse" />
                    <span className="text-xs font-bold text-skoleom-lime uppercase tracking-wide">Powered by SeSync</span>
                  </div>
                  <button onClick={() => setSelectedCapsule(null)} className="p-2 rounded-full hover:bg-white/10">
                    <X size={18} />
                  </button>
                </div>

                <div className="flex gap-6">
                  <img
                    src={selectedCapsule.product?.image}
                    alt={selectedCapsule.product?.name}
                    className="w-32 h-32 rounded-2xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-xs text-skoleom-orange uppercase tracking-widest font-bold mb-1">{selectedCapsule.product?.brand}</p>
                    <h3 className="text-2xl font-bold mb-2">{selectedCapsule.product?.name}</h3>
                    <p className="text-sm text-white/60 mb-3">{selectedCapsule.product?.description}</p>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl display-text text-gradient">{selectedCapsule.product?.price?.toFixed(2)} €</span>
                      <span className="text-xs text-white/50">Stock : {selectedCapsule.product?.stock}</span>
                    </div>
                    <div className="flex gap-1 mt-2 text-xs text-white/60">
                      AI confidence: <span className="text-skoleom-lime font-bold">{(selectedCapsule.aiConfidence * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={handleBuyNow}
                    disabled={addedToCart}
                    className="btn-skoleom flex-1 flex items-center justify-center gap-2"
                  >
                    {addedToCart ? (
                      <>✓ Ajouté au panier</>
                    ) : (
                      <><ShoppingBag size={18} /> Ajouter au panier · Sans quitter la vidéo</>
                    )}
                  </button>
                </div>

                <p className="text-center text-xs text-white/40 mt-4">
                  Watch. Click. Buy.® · L'expérience reprend automatiquement après l'achat
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
