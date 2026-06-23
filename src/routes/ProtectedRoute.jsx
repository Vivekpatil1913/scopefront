import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { roleHome } from '../constants';

/**
 * Guards a route by authentication and (optionally) allowed roles.
 * Mirrors the backend RBAC so the UI never shows what the API would reject.
 */
export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50">
        <div className="flex items-center gap-3 text-slate-500">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
          Loading…
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    // Send unauthenticated admin-area hits to the admin login, else the site login.
    const loginPath = location.pathname.startsWith('/admin') ? '/admin/login' : '/login';
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }
  // Block cross-role access via URL manipulation → bounce to the user's own home.
  if (roles && roles.length && !roles.includes(user.role)) {
    return <Navigate to={roleHome(user.role)} replace />;
  }
  return children;
}
