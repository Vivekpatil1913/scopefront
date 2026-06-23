import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const NAVY = 'linear-gradient(180deg,#1c2c66 0%,#162149 100%)';
const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/leaderboard', label: 'Leaderboard' },
];

const Logo = ({ onClick }) => (
  <Link to="/" onClick={onClick} className="flex items-center">
    <img src="/sumago-logo.png" alt="Sumago Center of Practical Excellence" className="h-10 object-contain" />
  </Link>
);

export default function PublicLayout() {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <div className="min-h-screen bg-white">
      <header className={`sticky top-0 z-40 text-white transition-shadow duration-300 ${scrolled ? 'shadow-lg' : ''}`} style={{ backgroundImage: NAVY }}>
        <nav className="container-x flex h-16 items-center justify-between">
          <Logo onClick={() => setOpen(false)} />

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end
                className={({ isActive }) => `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-rose-300' : 'text-slate-200 hover:text-white'}`}>
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <a href="/admin/login" target="_blank" rel="noopener noreferrer" className="px-3 py-2 text-sm font-semibold text-slate-300 hover:text-white">Admin Login</a>
            {isAuthenticated ? (
              <Link to="/dashboard" className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#16225e] hover:bg-slate-100">Dashboard <ArrowRight size={15} /></Link>
            ) : (
              <>
                <Link to="/login" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">Login ↗</Link>
                <Link to="/register" className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#16225e] hover:bg-slate-100">Apply Now <ArrowUpRight size={15} /></Link>
              </>
            )}
          </div>

          <button className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden border-t border-white/10 lg:hidden" style={{ backgroundImage: NAVY }}>
              <div className="container-x flex flex-col gap-1 py-4">
                {links.map((l) => (
                  <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)}
                    className={({ isActive }) => `rounded-lg px-3 py-2.5 font-semibold ${isActive ? 'bg-white/10 text-rose-300' : 'text-slate-200'}`}>
                    {l.label}
                  </NavLink>
                ))}
                <div className="mt-2 grid gap-2">
                  {isAuthenticated ? (
                    <Link to="/dashboard" className="rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#16225e]">Dashboard</Link>
                  ) : (
                    <>
                      <Link to="/login" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2.5 text-center text-sm font-semibold text-white">Login ↗</Link>
                      <Link to="/register" className="rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#16225e]">Apply Now</Link>
                    </>
                  )}
                  <a href="/admin/login" target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2.5 text-center text-sm font-semibold text-slate-300">Admin Login ↗</a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main><Outlet /></main>

      <footer className="text-slate-300" style={{ backgroundImage: NAVY }}>
        <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src="/sumago-logo.png" alt="Sumago" className="mb-3 h-12 object-contain" />
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              Maharashtra's largest student leadership, learning & career network.
              Build. Lead. Inspire — by Sumago Infotech.
            </p>
          </div>
          <div>
            <h6 className="mb-3 font-display font-bold text-white">Program</h6>
            <ul className="grid gap-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/register" className="hover:text-white">Apply</Link></li>
              <li><Link to="/leaderboard" className="hover:text-white">Leaderboard</Link></li>
            </ul>
          </div>
          <div>
            <h6 className="mb-3 font-display font-bold text-white">Explore</h6>
            <ul className="grid gap-2 text-sm text-slate-400">
              <li><Link to="/events" className="hover:text-white">Events</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li>Engineering · MBA · MCA</li>
            </ul>
          </div>
          <div>
            <h6 className="mb-3 font-display font-bold text-white">Get involved</h6>
            <p className="mb-4 text-sm text-slate-400">Limited seats every season. Getting selected is prestigious.</p>
            <Link to="/register" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#16225e]">Become an Ambassador <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-x flex flex-col justify-between gap-2 py-5 text-xs text-slate-400 md:flex-row">
            <span>© 2026 Sumago Infotech Pvt. Ltd. All rights reserved.</span>
            <span>Lead the Future · Future Leaders of Maharashtra</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
