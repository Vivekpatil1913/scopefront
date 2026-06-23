import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard, Users, Building2, Building, Map, MapPin, ClipboardList, ClipboardCheck, CheckSquare, CalendarDays,
  GraduationCap, Briefcase, Award, BarChart3, ShieldCheck, Settings, Menu, X, LogOut, Bell,
  ChevronDown, ChevronUp, ChevronRight, PanelLeftClose, PanelLeftOpen,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { roleHome } from '../constants';

// Permission-gated navigation grouped into accordion sections (SCOPE-style).
// Exactly one section is open at a time; the section holding the active route
// auto-opens and its header is highlighted.
const SECTIONS = [
  { label: 'Workspace', items: [
    { label: 'Dashboard', icon: LayoutDashboard, perm: null, to: (home) => home },
    { label: 'Ambassadors', icon: Users, perm: 'user.view', to: () => '/admin/ambassadors' },
    { label: 'Review Queue', icon: ClipboardCheck, perm: 'task.review', to: () => '/admin/review' },
  ] },
  { label: 'People', items: [
    { label: 'Applications', icon: ClipboardList, perm: 'application.view', to: () => '/admin/applications' },
    { label: 'Colleges', icon: Building2, perm: 'user.view', to: () => '/admin/colleges' },
  ] },
  { label: 'Masters', items: [
    { label: 'States', icon: Map, perm: 'user.view', to: () => '/admin/states' },
    { label: 'Districts', icon: MapPin, perm: 'user.view', to: () => '/admin/districts' },
    { label: 'Cities', icon: Building, perm: 'user.view', to: () => '/admin/cities' },
  ] },
  { label: 'Programs', items: [
    { label: 'Tasks', icon: CheckSquare, perm: 'task.view', to: () => '/admin/tasks' },
    { label: 'Events', icon: CalendarDays, perm: 'event.view', to: () => '/admin/events' },
    { label: 'LMS', icon: GraduationCap, perm: 'lms.manage', to: () => '/admin/lms' },
    { label: 'Internships', icon: Briefcase, perm: 'internship.manage', to: () => '/admin/internships' },
    { label: 'Certificates', icon: Award, perm: 'certificate.issue', to: () => '/admin/certificates' },
  ] },
  { label: 'System', items: [
    { label: 'Security', icon: ShieldCheck, perm: null, to: () => '/admin/security' },
    { label: 'Settings', icon: Settings, perm: 'user.view', to: () => '/admin/settings' },
  ] },
];

const ROLE_LABEL = {
  super_admin: 'Super Admin', state_coordinator: 'State Coordinator',
  district_lead: 'District Lead', college_coordinator: 'College Coordinator', trainer: 'Trainer',
};

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('ssap_admin_collapsed') === '1');
  const home = roleHome(user?.role);
  const NAVY = 'linear-gradient(135deg,#2f49c0,#1a2a73)';

  const can = (perm) => !perm || user?.role === 'super_admin' || (user?.permissions || []).includes(perm);
  const matches = (item) => { const t = item.to(home); return t === '/' ? location.pathname === '/' : location.pathname.startsWith(t); };

  // Accordion: exactly one section open. The section holding the active route is
  // open by default; opening another closes the previous. Snaps back to the active
  // section whenever the route changes.
  const activeSection = SECTIONS.find((s) => s.items.some(matches))?.label || SECTIONS[0].label;
  const [openSection, setOpenSection] = useState(null);
  const currentOpen = openSection ?? activeSection;
  const toggleSec = (label) => setOpenSection((prev) => ((prev ?? activeSection) === label ? null : label));

  useEffect(() => { setOpen(false); setProfileOpen(false); setOpenSection(null); }, [location.pathname]);
  useEffect(() => { localStorage.setItem('ssap_admin_collapsed', collapsed ? '1' : '0'); }, [collapsed]);
  const handleLogout = async () => { await logout(); navigate('/admin/login'); };

  const crumb = (() => {
    const seg = location.pathname.split('/').filter(Boolean).pop() || 'dashboard';
    return seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  })();

  const NavItem = ({ n, mini }) => (
    <NavLink to={n.to(home)} end title={mini ? n.label : undefined}
      className={({ isActive }) => `group relative flex items-center rounded-xl text-[15px] font-medium transition
        ${mini ? 'justify-center px-0 py-2.5' : 'gap-3 px-3.5 py-2.5'}
        ${isActive ? 'bg-white/[0.12] font-semibold text-rose-400' : 'text-slate-200/90 hover:bg-white/5 hover:text-white'}`}>
      {({ isActive }) => (
        <>
          {isActive && !mini && <span className="pointer-events-none absolute -left-[18px] top-1/2 h-7 w-1 -translate-y-1/2 rounded-r bg-rose-500" />}
          <n.icon size={19} className="shrink-0" />
          {!mini && n.label}
        </>
      )}
    </NavLink>
  );

  const Sidebar = ({ mini = false }) => (
    <div className="relative flex h-full flex-col overflow-hidden text-white"
      style={{ backgroundImage: 'linear-gradient(180deg,#1c2c66 0%,#162149 100%)' }}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

      {/* Logo */}
      <div className={`relative flex flex-col items-center gap-1 px-4 py-5 ${mini ? 'px-0' : ''}`}>
        {mini ? (
          <img src="/sumago-logo.png" alt="Sumago" className="h-9 w-9 object-contain" />
        ) : (
          <>
            <img src="/sumago-logo.png" alt="Sumago Center of Practical Excellence" className="h-14 object-contain" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300">Ambassador</span>
          </>
        )}
      </div>

      {/* Nav — accordion: one section open at a time; active section auto-opens & highlights */}
      <nav className="scrollbar-slim relative flex-1 space-y-2 overflow-y-auto px-3 py-4">
        {SECTIONS.map((sec) => {
          const items = sec.items.filter((i) => can(i.perm));
          if (!items.length) return null;

          // Collapsed icon-rail: show every item, no headers.
          if (mini) {
            return <div key={sec.label} className="space-y-1 pb-1">{items.map((n) => <NavItem key={n.label} n={n} mini />)}</div>;
          }

          const isOpen = currentOpen === sec.label;
          return (
            <div key={sec.label}>
              <button onClick={() => toggleSec(sec.label)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition ${
                  isOpen ? 'text-white shadow-md' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
                style={isOpen ? { backgroundImage: 'linear-gradient(135deg,#a01f3c,#6d1226)' } : undefined}>
                <span className="flex items-center gap-2.5">
                  {isOpen && <span className="h-2 w-2 rounded-full bg-white/80" />}
                  {sec.label}
                </span>
                {isOpen ? <ChevronUp size={16} className="opacity-80" /> : <ChevronRight size={16} />}
              </button>

              {isOpen && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}
                  className="mt-1.5 rounded-2xl bg-white/[0.05] p-1.5">
                  {items.map((n) => <NavItem key={n.label} n={n} mini={false} />)}
                </motion.div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User + logout */}
      <div className="relative border-t border-white/10 p-3">
        {!mini && (
          <div className="mb-2 px-1">
            <div className="truncate text-sm font-semibold text-white">{user?.name}</div>
            <div className="truncate text-xs text-slate-400">{ROLE_LABEL[user?.role] || user?.role}</div>
          </div>
        )}
        <button onClick={handleLogout} title="Logout"
          className={`flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 py-2 text-sm text-slate-200 hover:bg-white/10 ${mini ? 'px-0' : ''}`}>
          <LogOut size={15} />{!mini && 'Logout'}
        </button>
      </div>
    </div>
  );

  const railW = collapsed ? 'lg:w-[76px]' : 'lg:w-64';
  const contentPad = collapsed ? 'lg:pl-[76px]' : 'lg:pl-64';

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className={`fixed inset-y-0 left-0 z-40 hidden transition-all duration-200 lg:block ${railW}`}>
        <Sidebar mini={collapsed} />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden">
              <button onClick={() => setOpen(false)} className="absolute right-3 top-5 z-10 text-slate-300"><X size={20} /></button>
              <Sidebar />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className={`transition-all duration-200 ${contentPad}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)}><Menu size={22} className="text-slate-600" /></button>
          <button className="hidden text-slate-400 hover:text-slate-700 lg:block" onClick={() => setCollapsed((c) => !c)} title={collapsed ? 'Expand' : 'Collapse'}>
            {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
          <div className="leading-tight">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{ROLE_LABEL[user?.role] || 'Admin'} Workspace</div>
            <div className="text-sm font-semibold text-slate-700">Home <span className="text-slate-300">/</span> {crumb}</div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button className="relative text-slate-400 hover:text-slate-700"><Bell size={20} /><span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rose-600" /></button>

            {/* Profile dropdown */}
            <div className="relative">
              <button onClick={() => setProfileOpen((o) => !o)}
                className={`flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition hover:bg-slate-100 ${profileOpen ? 'bg-slate-100' : ''}`}>
                <div className="hidden text-right leading-tight sm:block">
                  <div className="text-sm font-bold text-slate-800">{user?.name}</div>
                  <div className="text-[11px] uppercase text-slate-400">{user?.email}</div>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white" style={{ background: NAVY }}>{user?.name?.[0]}</span>
                {profileOpen ? <ChevronUp size={15} className="text-slate-400" /> : <ChevronDown size={15} className="text-slate-400" />}
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <motion.div initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-e3">
                      <div className="flex items-center gap-3 p-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-base font-bold text-white" style={{ background: NAVY }}>{user?.name?.[0]}</span>
                        <div className="min-w-0">
                          <div className="truncate font-bold text-slate-900">{user?.name}</div>
                          <div className="truncate text-sm text-slate-500">{user?.email}</div>
                          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{ROLE_LABEL[user?.role] || user?.role}</div>
                        </div>
                      </div>
                      <div className="my-1 border-t border-slate-100" />
                      <button onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50">
                        <LogOut size={16} /> Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
