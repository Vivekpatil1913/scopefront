import { useEffect, useState } from 'react';
import { eventService } from '../services/authService';
import EventCard from '../components/marketing/EventCard';
import EmptyState from '../components/ui/EmptyState';

/** Events INSIDE the student portal — never redirects to the public website. */
export default function PortalEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventService.list().then(setEvents).catch(() => setEvents([])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Events</h1>
        <p className="text-sm text-slate-500">Register for upcoming sessions and earn participation points.</p>
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-80 w-full rounded-2xl" />)}</div>
      ) : !events.length ? (
        <EmptyState emoji="📅" title="No events available currently" description="Upcoming events will be displayed here. Check back soon — your coordinator publishes new sessions regularly." />
      ) : (
        <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((e) => <EventCard key={e.id} event={e} basePath="/dashboard/events" />)}
        </div>
      )}
    </div>
  );
}
