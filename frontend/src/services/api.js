import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('skoleom_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem('skoleom_refresh');
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_BASE}/auth/refresh`, { refreshToken });
          localStorage.setItem('skoleom_token', data.data.accessToken);
          original.headers.Authorization = `Bearer ${data.data.accessToken}`;
          return api(original);
        } catch {
          localStorage.removeItem('skoleom_token');
          localStorage.removeItem('skoleom_refresh');
        }
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (d) => api.post('/auth/register', d).then((r) => r.data.data),
  login: (d) => api.post('/auth/login', d).then((r) => r.data.data),
  me: () => api.get('/auth/me').then((r) => r.data.data),
  logout: () => api.post('/auth/logout'),
};

export const contentAPI = {
  list: (params) => api.get('/content', { params }).then((r) => r.data),
  featured: () => api.get('/content/featured').then((r) => r.data.items),
  detail: (id) => api.get(`/content/${id}`).then((r) => r.data.data),
};

export const productAPI = {
  list: (params) => api.get('/products', { params }).then((r) => r.data),
  detail: (id) => api.get(`/products/${id}`).then((r) => r.data.data),
};

export const capsuleAPI = {
  byContent: (contentId) =>
    api.get(`/capsules/by-content/${contentId}`).then((r) => r.data.items),
  click: (id) => api.post(`/capsules/${id}/click`).then((r) => r.data.data),
};

export const cartAPI = {
  get: () => api.get('/orders/cart').then((r) => r.data.data),
  add: (d) => api.post('/orders/cart', d).then((r) => r.data.data),
  update: (id, d) => api.patch(`/orders/cart/${id}`, d).then((r) => r.data.data),
  remove: (id) => api.delete(`/orders/cart/${id}`).then((r) => r.data.data),
  clear: () => api.delete('/orders/cart').then((r) => r.data.data),
  checkout: (d) => api.post('/orders/checkout', d).then((r) => r.data.data),
  myOrders: () => api.get('/orders/me').then((r) => r.data.items),
};

export const ecosystemAPI = {
  businessUnits: (params) =>
    api.get('/ecosystem/business-units', { params }).then((r) => r.data),
  stats: () => api.get('/ecosystem/stats').then((r) => r.data.data),
  brands: () => api.get('/ecosystem/brands').then((r) => r.data.items),
};

export const analyticsAPI = {
  track: (event) => api.post('/analytics/track', event).catch(() => null),
  dashboard: () => api.get('/analytics/dashboard').then((r) => r.data.data),
};

export const adminAPI = {
  overview: () => api.get('/admin/overview').then((r) => r.data.data),
};

export default api;
