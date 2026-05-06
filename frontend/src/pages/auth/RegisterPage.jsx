import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SkoleomLogo from '../../components/ui/SkoleomLogo';

export default function RegisterPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (e2) {
      setError(e2.response?.data?.message || "Erreur lors de l'inscription");
    } finally { setLoading(false); }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-32 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-skoleom-orange/15 rounded-full blur-[180px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-strong rounded-3xl p-10 grain-overlay"
      >
        <div className="flex justify-center mb-6"><SkoleomLogo size={56} /></div>
        <h1 className="display-text text-4xl mb-2 text-center">Rejoignez l'Univers.</h1>
        <p className="text-white/50 text-center mb-8 text-sm">Créez votre compte Skoleom</p>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <input value={form.firstName} onChange={set('firstName')} placeholder="Prénom" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skoleom-lime" required />
            <input value={form.lastName} onChange={set('lastName')} placeholder="Nom" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skoleom-lime" required />
          </div>
          <input type="email" value={form.email} onChange={set('email')} placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skoleom-lime" required />
          <input type="password" value={form.password} onChange={set('password')} placeholder="Mot de passe (8+ caractères)" minLength={8} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skoleom-lime" required />

          {error && <div className="text-skoleom-orange text-sm bg-skoleom-orange/10 border border-skoleom-orange/30 rounded-xl px-4 py-2">{error}</div>}

          <button type="submit" disabled={loading} className="btn-skoleom w-full flex items-center justify-center gap-2">
            {loading ? 'Création...' : <>Créer mon compte <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="text-center text-sm text-white/60 mt-6">
          Déjà inscrit ? <Link to="/login" className="text-skoleom-lime font-semibold">Se connecter</Link>
        </p>
      </motion.div>
    </div>
  );
}
