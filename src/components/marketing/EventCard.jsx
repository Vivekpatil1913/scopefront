import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Video, Clock } from 'lucide-react';
import { Card } from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { useCountdown } from '../../hooks/useCountdown';

// Cover gradient + chip tone per event type (keeps the grid colorful but on-brand).
const typeStyles = {
  conference: { grad: 'from-primary-600 to-secondary-600', tone: 'info' },
  bootcamp: { grad: 'from-secondary-600 to-primary-700', tone: 'brand' },
  hackathon: { grad: 'from-accent-500 to-primary-600', tone: 'info' },
  workshop: { grad: 'from-primary-500 to-accent-500', tone: 'brand' },
  leadership: { grad: 'from-secondary-500 to-accent-600', tone: 'info' },
  webinar: { grad: 'from-primary-600 to-accent-600', tone: 'brand' },
  other: { grad: 'from-primary-600 to-secondary-600', tone: 'muted' },
};

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) + ' · ' +
    d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
}

export default function EventCard({ event, basePath = '/events' }) {
  const style = typeStyles[event.type] || typeStyles.other;
  const cd = useCountdown(event.start_at);
  const cap = event.capacity || 0;
  const pct = event.fillPercent ?? (cap ? Math.round((event.registered / cap) * 100) : 0);

  return (
    <Card hover className="flex h-full flex-col overflow-hidden">
      {/* Cover (banner image if present, else gradient) */}
      <div className={`relative h-32 bg-gradient-to-br ${style.grad}`}>
        {event.banner_url && (
          <img src={event.banner_url} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <span className="absolute left-3 top-3"><Badge tone={style.tone}>{event.type}</Badge></span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-xs font-semibold text-white backdrop-blur">
          {event.mode === 'offline' ? <MapPin size={12} /> : <Video size={12} />} {event.mode}
        </span>
      </div>

      {/* Body grows; footer pinned to bottom → all cards equal height */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 font-bold text-slate-900">{event.title}</h3>

        <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays size={15} /> {formatDate(event.start_at)}
        </div>

        {/* Countdown row — always reserved so heights stay equal */}
        <div className="mt-2 flex h-6 items-center text-sm font-semibold text-primary-600">
          {event.isPast ? (
            <span className="text-slate-400">Event ended</span>
          ) : cd.done ? (
            <span className="inline-flex items-center gap-1 text-success"><Clock size={14} /> Happening now</span>
          ) : (
            <span className="tabular">{cd.d}d : {cd.h}h : {cd.m}m left</span>
          )}
        </div>

        {/* Footer pinned bottom */}
        <div className="mt-auto pt-4">
          <div className="mb-1 flex justify-between text-xs text-slate-500">
            <span>{event.registered}/{cap} seats</span>
            <span>{pct}% full</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full bg-gradient-to-r ${style.grad}`} style={{ width: `${pct}%` }} />
          </div>
          <Button as={Link} to={`${basePath}/${event.slug}`} size="sm" className="mt-4 w-full">
            {event.isPast ? 'View details' : 'Register'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
