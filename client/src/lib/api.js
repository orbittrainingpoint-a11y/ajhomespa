const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const TOKEN_KEY = 'hmd_admin_token';

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(body.error || res.statusText);
    err.status = res.status;
    throw err;
  }
  return body;
}

function authHeaders() {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function handleSessionExpired() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem('hmd_admin_username');
  if (!window.location.pathname.startsWith('/admin/login')) {
    window.location.href = '/admin/login';
  }
}

async function adminRequest(path, options = {}) {
  try {
    return await request(path, {
      ...options,
      headers: { ...authHeaders(), ...(options.headers || {}) },
    });
  } catch (err) {
    if (err.status === 401) {
      handleSessionExpired();
      err.message = 'Your session expired — redirecting to login…';
    }
    throw err;
  }
}

export const api = {
  getServices: (category) => request(`/services${category && category !== 'all' ? `?category=${category}` : ''}`),
  getService: (slug) => request(`/services/${slug}`),
  getPackages: () => request('/packages'),
  getTherapists: () => request('/therapists'),
  getReviews: () => request('/reviews'),
  markHelpful: (id) => request(`/reviews/${id}/helpful`, { method: 'POST' }),
  getAreas: () => request('/areas'),
  getFaqs: () => request('/faqs'),
  createBooking: (payload) => request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  createContact: (payload) => request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  getContent: (pageKey) => request(`/content/${pageKey}`),
  getLinks: () => request('/links'),
  getImages: () => request('/images'),
  getBlogPosts: () => request('/blog'),
  getBlogPost: (slug) => request(`/blog/${slug}`),
  getLocations: () => request('/locations'),
  getLocation: (slug) => request(`/locations/${slug}`),
  getCaseStudies: () => request('/case-studies'),
  getCaseStudy: (slug) => request(`/case-studies/${slug}`),
};

export const auth = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  isLoggedIn: () => Boolean(localStorage.getItem(TOKEN_KEY)),
  login: async (username, password) => {
    const result = await request('/admin/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    localStorage.setItem(TOKEN_KEY, result.token);
    localStorage.setItem('hmd_admin_username', result.username);
    return result;
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('hmd_admin_username');
  },
  getUsername: () => localStorage.getItem('hmd_admin_username'),
  changePassword: (currentPassword, newPassword) =>
    adminRequest('/admin/change-password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) }),
};

export const adminApi = {
  getContent: (pageKey) => request(`/content/${pageKey}`),
  updateContent: (pageKey, content) =>
    adminRequest(`/admin/content/${pageKey}`, { method: 'PUT', body: JSON.stringify({ content }) }),

  getLinks: () => request('/links'),
  updateLinks: (links) => adminRequest('/admin/links', { method: 'PUT', body: JSON.stringify(links) }),

  getServices: () => adminRequest('/admin/services'),
  createService: (service) => adminRequest('/admin/services', { method: 'POST', body: JSON.stringify(service) }),
  updateService: (id, service) => adminRequest(`/admin/services/${id}`, { method: 'PUT', body: JSON.stringify(service) }),
  deleteService: (id) => adminRequest(`/admin/services/${id}`, { method: 'DELETE' }),

  getBookings: () => adminRequest('/admin/bookings'),
  updateBookingStatus: (id, status) => adminRequest(`/admin/bookings/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  getContactRequests: () => adminRequest('/admin/contact-requests'),
  updateContactStatus: (id, status) => adminRequest(`/admin/contact-requests/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  getMedia: () => adminRequest('/admin/media'),
  uploadMedia: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_URL}/admin/media`, {
      method: 'POST',
      headers: authHeaders(),
      body: formData,
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 401) {
        handleSessionExpired();
        throw new Error('Your session expired — redirecting to login…');
      }
      throw new Error(body.error || res.statusText);
    }
    return body;
  },
  deleteMedia: (id) => adminRequest(`/admin/media/${id}`, { method: 'DELETE' }),

  getImages: () => request('/images'),
  updateImage: (slotKey, imageUrl) =>
    adminRequest(`/admin/images/${slotKey}`, { method: 'PUT', body: JSON.stringify({ imageUrl }) }),

  getBlogPosts: () => adminRequest('/admin/blog'),
  createBlogPost: (post) => adminRequest('/admin/blog', { method: 'POST', body: JSON.stringify(post) }),
  updateBlogPost: (id, post) => adminRequest(`/admin/blog/${id}`, { method: 'PUT', body: JSON.stringify(post) }),
  deleteBlogPost: (id) => adminRequest(`/admin/blog/${id}`, { method: 'DELETE' }),
};

// Fallback defaults, used only until /api/links has loaded.
export const BRAND = {
  phone: '+971 56 951 6791',
  whatsapp: '971569516791',
  email: 'info@homemassagedubai.io',
  instagram: '@homemassagedubaii',
  facebook: '@homemassagedubai',
  address: 'Dubai Marina Dispatch Hub, Dubai — United Arab Emirates',
};
