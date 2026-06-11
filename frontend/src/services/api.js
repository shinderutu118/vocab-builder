import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ─── Words API ─────────────────────────────────────────────────────────────────

export const wordApi = {
  getAll: () => api.get('/words').then((r) => r.data.data),

  add: (word) => api.post('/words', { word }).then((r) => r.data.data),

  delete: (id) => api.delete(`/words/${id}`),

  getDue: () => api.get('/words/review/due').then((r) => r.data),

  submitReview: (id, isCorrect, devMode) =>
    api.post(`/words/review/${id}`, { isCorrect, devMode }).then((r) => r.data.data),

  getStats: () => api.get('/words/stats').then((r) => r.data.data),
};

export default api;
