import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SkoleomLogo from '../../components/ui/SkoleomLogo';

export default function LoginPage() {
  const [email, setEmail] = useState('demo@skoleom.com');
  const [password, setPassword] = useState('Demo2024!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const u = await login(email, password);
      navigate(u.role === 'admin' ? '/admin' : from, { replace: true });
    } catch (e2) {
      setError(e2.response?.data?.message || 'Identifiants invalides');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-32 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-skoleom-lime/15 rounded-full blur-[180px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-strong rounded-3xl p-10 grain-overlay"
      >
        <div className="flex justify-center mb-6">
          <SkoleomLogo size={56} />
        </div>
        <h1 className="display-text text-4xl mb-2 text-center">Bon retour.</h1>
        <p className="text-white/50 text-center mb-8 text-sm">Connectez-vous à Skoleom Universe</p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-skoleom-lime"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-skoleom-lime"
                required
              />
            </div>
          </div>

          {error && <div className="text-skoleom-orange text-sm bg-skoleom-orange/10 border border-skoleom-orange/30 rounded-xl px-4 py-2">{error}</div>}

          <button type="submit" disabled={loading} className="btn-skoleom w-full flex items-center justify-center gap-2">
            {loading ? 'Connexion...' : <>Se connecter <ArrowRight size={16} /></>}
          </button>
        </form>

        <div className="mt-6 p-4 glass rounded-xl text-xs text-white/60 space-y-1">
          <p className="font-bold text-skoleom-lime mb-1">🎮 Comptes démo :</p>
          <p>👤 User : <code>demo@skoleom.com</code> / <code>Demo2024!</code></p>
          <p>⚡ Admin : <code>admin@skoleom.com</code> / <code>SkoleomAdmin2024!</code></p>
        </div>

        <p className="text-center text-sm text-white/60 mt-6">
          Pas encore de compte ? <Link to="/register" className="text-skoleom-lime font-semibold">Créer un compte</Link>
        </p>
      </motion.div>
    </div>
  );
}
