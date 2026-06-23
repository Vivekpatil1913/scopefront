import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

// Cookie-based auth: tokens live in HttpOnly cookies, never in JS/localStorage.
// `withCredentials` sends them automatically on every request.
const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

const CSRF_COOKIE = 'ssap_csrf';
const MUTATING = ['post', 'put', 'patch', 'delete'];

function readCookie(name) {
  const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

/** Ensure a CSRF cookie exists (call once at app start and after login). */
export async function ensureCsrf() {
  if (!readCookie(CSRF_COOKIE)) {
    try { await apiClient.get('/auth/csrf'); } catch (_) { /* ignore */ }
  }
}

// Attach CSRF header on state-changing requests (double-submit-cookie).
apiClient.interceptors.request.use((config) => {
  if (MUTATING.includes((config.method || '').toLowerCase())) {
    const token = readCookie(CSRF_COOKIE);
    if (token) config.headers['X-CSRF-Token'] = token;
  }
  return config;
});

// Silent refresh on 401 via the refresh cookie (single retry, queued).
let isRefreshing = false;
let queue = [];
const flush = (err) => { queue.forEach((p) => (err ? p.reject(err) : p.resolve())); queue = []; };

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const isAuthCall = original?.url?.includes('/auth/');

    if (status === 401 && !original._retry && !isAuthCall) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => queue.push({ resolve, reject })).then(() => apiClient(original));
      }
      original._retry = true;
      isRefreshing = true;
      try {
        await apiClient.post('/auth/refresh');   // rotates cookies server-side
        flush(null);
        return apiClient(original);
      } catch (err) {
        flush(err);
        if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')
            && !window.location.pathname.startsWith('/admin/login')) {
          window.location.href = '/login';
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
