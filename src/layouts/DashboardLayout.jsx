import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard, CheckSquare, CalendarDays, GraduationCap, Trophy, User,
  Wrench, Menu, X, Bell, Sun, Moon, LogOut, Plus, ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { ADMIN_ROLES } from '../constants';

const mainNav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/dashboard/events', label: 'Events', icon: CalendarDays },
  { to: '/dashboard/learn', label: 'Learn', icon: GraduationCap },
  { to: '/dashboard/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/dashboard/profile', label: 'Profile', icon: User },
  { to: '/dashboard/security', label: 'Security', icon: ShieldCheck },
];
const bottomNav = [mainNav[0], mainNav[1], mainNav[4], mainNav[5]];

function NavItem({ to, label, icon: Icon, onClick }) {
  return (
    <NavLink to={to} end={to === '/dashboard'} onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
          isActive ? 'bg-grad-brand text-white shadow-brand' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
        }`}>
      <Icon size={19} /> {label}
    </NavLink>
  );
}

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isAdmin = ADMIN_ROLES.includes(user?.role);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  const handleLogout = async () => { await logout(); navigate('/login'); };

  const SidebarInner = (
    <>
      <div className="mb-6 rounded-xl px-3 py-2.5" style={{ backgroundImage: 'linear-gradient(180deg,#1c2c66 0%,#162149 100%)' }}>
        <img src="/sumago-logo.png" alt="Sumago" className="h-8 object-contain" />
      </div>
      <nav className="flex-1 space-y-1">
        <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">Menu</p>
        {mainNav.map((i) => <NavItem key={i.to} {...i} />)}
        {isAdmin && (
          <>
            <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-wider text-slate-400">Management</p>
            <NavItem to="/admin/review" label="Review Queue" icon={Wrench} />
          </>
        )}
      </nav>
      <div className="mt-auto border-t border-slate-200 pt-3">
        <div className="mb-3 flex items-center gap-2 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-grad-brand text-sm font-bold text-white">{user?.name?.[0]}</span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-slate-800">{user?.name}</div>
            <div className="truncate text-xs capitalize text-slate-400">{user?.role?.replace('_', ' ')}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-200 bg-white p-3 lg:flex">
        {SidebarInner}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white p-3 shadow-e3 lg:hidden">
              <button onClick={() => setOpen(false)} className="absolute right-3 top-3 text-slate-400"><X size={20} /></button>
              {SidebarInner}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/85 px-4 backdrop-blur sm:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menu"><Menu size={22} /></button>
          <div className="hidden sm:block">
            <div className="font-semibold text-slate-900">Welcome back, {user?.name?.split(' ')[0]} 👋</div>
            <div className="text-xs capitalize text-slate-400">{user?.role?.replace('_', ' ')}</div>
          </div>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <button onClick={toggle} className="grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100" aria-label="Theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="relative grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100" aria-label="Notifications">
              <Bell size={18} /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
            </button>
            <span className="points-pill">⭐ {user?.total_points ?? 0}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-grad-brand text-sm font-bold text-white">{user?.name?.[0]}</span>
          </div>
        </header>

        <main className="px-4 pb-24 pt-5 sm:px-6 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-2 py-1.5 backdrop-blur lg:hidden">
        {bottomNav.slice(0, 2).map((i) => <BottomItem key={i.to} {...i} />)}
        <NavLink to="/dashboard/tasks" className="grid h-12 w-12 -translate-y-3 place-items-center rounded-full bg-grad-brand text-white shadow-brand"><Plus size={22} /></NavLink>
        {bottomNav.slice(2).map((i) => <BottomItem key={i.to} {...i} />)}
      </nav>
    </div>
  );
}

function BottomItem({ to, label, icon: Icon }) {
  return (
    <NavLink to={to} end={to === '/dashboard'} className={({ isActive }) =>
      `flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold ${isActive ? 'text-primary-600' : 'text-slate-400'}`}>
      <Icon size={20} /> {label}
    </NavLink>
  );
}
