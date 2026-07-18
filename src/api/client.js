const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

function getToken() {
  return localStorage.getItem('accessToken');
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  login: (phone, password) => request('/api/auth/login', { method: 'POST', body: { phone, password }, auth: false }),
  me: () => request('/api/auth/me'),

  dashboardStats: () => request('/api/dashboard/stats'),

  getAnnouncements: () => request('/api/announcements/all'),
  createAnnouncement: (body) => request('/api/announcements', { method: 'POST', body }),
  updateAnnouncement: (id, body) => request(`/api/announcements/${id}`, { method: 'PATCH', body }),
  deleteAnnouncement: (id) => request(`/api/announcements/${id}`, { method: 'DELETE' }),

  getNamazTimings: () => request('/api/namaz-timings', { auth: false }),
  putNamazTimings: (body) => request('/api/namaz-timings', { method: 'PUT', body }),

  getMasjidInfo: () => request('/api/masjid-info', { auth: false }),
  putMasjidInfo: (body) => request('/api/masjid-info', { method: 'PUT', body }),

  getAdmissions: (status) => request(`/api/admissions${status ? `?status=${status}` : ''}`),
  reviewAdmission: (id, body) => request(`/api/admissions/${id}`, { method: 'PATCH', body }),

  getDonations: () => request('/api/donations'),

  getExpenses: () => request('/api/expenses', { auth: false }),
  createExpense: (body) => request('/api/expenses', { method: 'POST', body }),
  deleteExpense: (id) => request(`/api/expenses/${id}`, { method: 'DELETE' })
};

export { getToken };
