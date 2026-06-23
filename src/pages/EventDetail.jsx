import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarDays, Clock, MapPin, Video, Users, ArrowLeft, CheckCircle2, Ticket,
} from 'lucide-react';
import { eventService } from '../services/authService';
import { useAuth } from '../contexts/AuthContext';
import { useCountdown } from '../hooks/useCountdown';
import { Panel, PanelBody } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

function fmt(iso, opts) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-IN', opts);
}

export default function EventDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  // Stay in whichever context we're rendered in (portal vs public website)
  const eventsBase = location.pathname.startsWith('/dashboard') ? '/dashboard/events' : '/events';
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    eventService.detail(slug).then(setEvent).catch(() => setEvent(null)).finally(() => setLoading(false));
  };
  useEffect(load, [slug]);

  const cd = useCountdown(event?.start_at);

  const handleRegister = async () => {
    if (!isAuthenticated) { navigate('/login', { state: { from: { pathname: `/events/${slug}` } } }); return; }
    setBusy(true); setError('');
    try {
      const res = await eventService.register(slug);
      setTicket(res.qrCode);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setBusy(false); }
  };

  if (loading) return <div className="container-x py-20"><div className="skeleton h-64 w-full rounded-lg" /></div>;
  if (!event) return (
    <div className="container-x py-20 text-center">
      <h1 className="text-2xl font-bold">Event not found</h1>
      <Button as={Link} to={eventsBase} className="mt-4">Back to events</Button>
    </div>
  );

  const cap = event.capacity || 0;
  const registered = event.isRegistered || ticket;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grad-aurora py-14 text-white">
        <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-40" />
        <div className="container-x relative">
          <Link to={eventsBase} className="mb-4 inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">
            <ArrowLeft size={16} /> All events
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="info" className="capitalize">{event.type}</Badge>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold capitalize">
              {event.mode === 'offline' ? <MapPin size={12} /> : <Video size={12} />} {event.mode}
            </span>
            {event.isPast && <Badge tone="muted">Ended</Badge>}
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold text-white sm:text-4xl">{event.title}</h1>
          {!event.isPast && !cd.done && (
            <div className="mt-5 inline-flex gap-3">
              {[['Days', cd.d], ['Hours', cd.h], ['Mins', cd.m], ['Secs', cd.s]].map(([l, v]) => (
                <div key={l} className="glass min-w-[64px] rounded-lg px-3 py-2 text-center">
                  <div className="font-display text-2xl font-extrabold tabular">{String(v).padStart(2, '0')}</div>
                  <div className="text-[10px] uppercase tracking-wide text-white/70">{l}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Body */}
      <section className="container-x grid gap-8 py-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold">About this event</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">{event.description}</p>

          <h3 className="mt-8 text-lg font-bold">What you'll get</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {['Live expert sessions', 'Participation certificate', `+${event.points} ambassador points`, 'Networking with peers'].map((p) => (
              <li key={p} className="flex items-center gap-2 text-slate-600"><CheckCircle2 size={18} className="text-success" /> {p}</li>
            ))}
          </ul>

          <h3 className="mt-8 text-lg font-bold">Details</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Panel><PanelBody className="flex items-center gap-3">
              <CalendarDays className="text-primary-600" /><div><div className="text-xs uppercase text-slate-400">Starts</div><div className="font-semibold">{fmt(event.start_at, { dateStyle: 'medium', timeStyle: 'short' })}</div></div>
            </PanelBody></Panel>
            <Panel><PanelBody className="flex items-center gap-3">
              <Clock className="text-primary-600" /><div><div className="text-xs uppercase text-slate-400">Ends</div><div className="font-semibold">{event.end_at ? fmt(event.end_at, { dateStyle: 'medium', timeStyle: 'short' }) : 'TBA'}</div></div>
            </PanelBody></Panel>
            <Panel><PanelBody className="flex items-center gap-3">
              {event.mode === 'offline' ? <MapPin className="text-primary-600" /> : <Video className="text-primary-600" />}
              <div><div className="text-xs uppercase text-slate-400">Location</div><div className="font-semibold">{event.venue || (event.mode === 'online' ? 'Online' : 'TBA')}</div></div>
            </PanelBody></Panel>
            <Panel><PanelBody className="flex items-center gap-3">
              <Users className="text-primary-600" /><div><div className="text-xs uppercase text-slate-400">Hosted by</div><div className="font-semibold">{event.host || 'Sumago Infotech'}</div></div>
            </PanelBody></Panel>
          </div>
        </div>

        {/* Sticky register card */}
        <div>
          <div className="lg:sticky lg:top-24">
            <Panel>
              <PanelBody>
                {registered ? (
                  <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                    <Ticket className="mx-auto text-success" size={32} />
                    <h3 className="mt-2 font-bold">You're registered! 🎉</h3>
                    <p className="mt-1 text-sm text-slate-500">Your check-in code</p>
                    <div className="mt-3 rounded-md border border-dashed border-slate-300 bg-slate-50 p-3 font-mono text-sm font-bold tracking-wider text-slate-700">
                      {ticket || 'Saved to your dashboard'}
                    </div>
                    <Button as={Link} to="/dashboard" variant="ghost" className="mt-4 w-full">Go to dashboard</Button>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-semibold text-slate-700">{event.registered}/{cap} registered</span>
                      <span className="text-slate-400">{event.fillPercent}% full</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-grad-brand" style={{ width: `${event.fillPercent}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-slate-500">
                      {event.isFull ? 'This event is full — join the waitlist.' : `${event.seatsLeft} seats left`}
                    </p>
                    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                    <Button onClick={handleRegister} loading={busy} disabled={event.isPast} className="mt-4 w-full" size="lg">
                      {event.isPast ? 'Event ended' : isAuthenticated ? 'Register now' : 'Login to register'}
                    </Button>
                    <p className="mt-3 text-center text-xs text-slate-400">Free for all Sumago ambassadors</p>
                  </>
                )}
              </PanelBody>
            </Panel>
          </div>
        </div>
      </section>
    </>
  );
}
