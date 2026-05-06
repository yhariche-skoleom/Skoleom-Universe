import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/layout/CartDrawer';

import HomePage from './pages/public/HomePage';
import HowItWorksPage from './pages/public/HowItWorksPage';
import EcosystemPage from './pages/public/EcosystemPage';
import StoresPage from './pages/public/StoresPage';
import ContentPage from './pages/public/ContentPage';
import WatchPage from './pages/public/WatchPage';
import TechnologyPage from './pages/public/TechnologyPage';
import { NewsPage, ContactPage, BusinessPage } from './pages/public/StaticPages';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import UserDashboard from './pages/user/UserDashboard';
import AdminConsole from './pages/admin/AdminConsole';

import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="pt-32 text-center text-skoleom-lime animate-pulse">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const location = useLocation();
  const isWatchPage = location.pathname.startsWith('/watch/');

  return (
    <div className="min-h-screen flex flex-col">
      {!isWatchPage && <Header />}
      <CartDrawer />

      <main className={!isWatchPage ? 'flex-1' : ''}>
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/ecosystem" element={<EcosystemPage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/content" element={<ContentPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/sesync" element={<TechnologyPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/watch/:id" element={<WatchPage />} />

          {/* AUTH */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* USER */}
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />

          {/* ADMIN */}
          <Route path="/admin/*" element={<ProtectedRoute role="admin"><AdminConsole /></ProtectedRoute>} />

          {/* 404 */}
          <Route path="*" element={
            <div className="pt-32 text-center px-6 py-32">
              <h1 className="display-text text-7xl text-gradient mb-4">404</h1>
              <p className="text-xl text-white/60 mb-8">Cette page n'existe pas dans l'univers Skoleom.</p>
              <a href="/" className="btn-skoleom inline-block">Retour à l'accueil</a>
            </div>
          } />
        </Routes>
      </main>

      {!isWatchPage && <Footer />}
    </div>
  );
}
