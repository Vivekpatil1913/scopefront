import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { authService } from '../services/authService';
import apiClient, { ensureCsrf } from '../services/apiClient';
import { TOKEN_KEYS } from '../constants';

const AuthContext = createContext(null);

/**
 * Cookie-session auth. Tokens are in HttpOnly cookies (not readable here);
 * the source of truth is `GET /auth/me`. We cache the non-sensitive user
 * object for instant UI, but always revalidate against the server.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(TOKEN_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(true);

  const cacheUser = useCallback((u) => {
    if (u) localStorage.setItem(TOKEN_KEYS.USER, JSON.stringify(u));
    else localStorage.removeItem(TOKEN_KEYS.USER);
    setUser(u);
  }, []);

  const login = useCallback(async (payload) => {
    const data = await authService.login(payload); // sets cookies server-side
    await ensureCsrf();
    cacheUser(data.user);
    return { user: data.user, redirectPath: data.redirectPath || '/dashboard' };
  }, [cacheUser]);

  const register = useCallback(async (payload) => {
    const data = await authService.register(payload);
    await ensureCsrf();
    cacheUser(data.user);
    return { user: data.user, redirectPath: data.redirectPath || '/dashboard' };
  }, [cacheUser]);

  const logout = useCallback(async () => {
    try { await authService.logout(); } catch (_) { /* ignore */ }
    cacheUser(null);
  }, [cacheUser]);

  // Revalidate session on mount (cookie auto-sent).
  useEffect(() => {
    ensureCsrf();
    authService.me()
      .then((profile) => cacheUser(profile))
      .catch(() => cacheUser(null))
      .finally(() => setLoading(false));
  }, [cacheUser]);

  // Re-fetch the current user (e.g. after a profile edit) so the shell updates.
  const refresh = useCallback(() => authService.me().then(cacheUser).catch(() => {}), [cacheUser]);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, refresh, isAuthenticated: !!user, api: apiClient }),
    [user, loading, login, register, logout, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
