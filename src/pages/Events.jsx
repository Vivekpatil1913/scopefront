import { useEffect, useState } from 'react';
import { eventService } from '../services/authService';
import EventCard from '../components/marketing/EventCard';
import { Chip } from '../components/ui/Badge';
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal';

const FILTERS = [
  { key: '', label: 'All' },
  { key: 'conference', label: 'Conferences' },
  { key: 'bootcamp', label: 'Bootcamps' },
  { key: 'hackathon', label: 'Hackathons' },
  { key: 'workshop', label: 'Workshops' },
  { key: 'webinar', label: 'Webinars' },
  { key: 'leadership', label: 'Leadership' },
];

export default function Events() {
  const [type, setType] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    eventService.list(type).then(setEvents).catch(() => setEvents([])).finally(() => setLoading(false));
  }, [type]);

  return (
    <>
      <section className="relative overflow-hidden bg-grad-aurora py-16 text-white">
        <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-40" />
        <div className="container-x relative text-center">
          <Reveal>
            <div className="eyebrow mb-2 text-accent-300">Events</div>
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Bootcamps, summits & hackathons</h1>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Learn from industry experts, build real projects and earn participation points.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <Chip key={f.key} active={type === f.key} onClick={() => setType(f.key)}>{f.label}</Chip>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-80 w-full rounded-md" />)}
          </div>
        ) : !events.length ? (
          <div className="rounded-md border border-dashed border-slate-300 py-16 text-center text-slate-400">
            No events in this category yet. Check back soon!
          </div>
        ) : (
          <Stagger className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <StaggerItem key={e.id} className="h-full">
                <EventCard event={e} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </section>
    </>
  );
}
