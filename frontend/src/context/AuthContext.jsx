import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('skoleom_token');
    if (!token) { setLoading(false); return; }
    authAPI.me().then(setUser).catch(() => {
      localStorage.removeItem('skoleom_token');
      localStorage.removeItem('skoleom_refresh');
    }).finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await authAPI.login({ email, password });
    localStorage.setItem('skoleom_token', data.accessToken);
    localStorage.setItem('skoleom_refresh', data.refreshToken);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await authAPI.register(payload);
    localStorage.setItem('skoleom_token', data.accessToken);
    localStorage.setItem('skoleom_refresh', data.refreshToken);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('skoleom_token');
    localStorage.removeItem('skoleom_refresh');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
}
