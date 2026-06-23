import { Users, GraduationCap, Building2, CalendarDays, Ticket, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ROLE_LABEL = {
  super_admin: 'Super Admin', state_coordinator: 'State Coordinator',
  district_lead: 'District Lead', college_coordinator: 'College Coordinator', trainer: 'Trainer',
};

const KPIS = [
  ['Total Students', '10,240', Users, 'text-primary-400'],
  ['Active Ambassadors', '2,480', TrendingUp, 'text-accent-400'],
  ['Active Colleges', '512', Building2, 'text-secondary-400'],
  ['Events', '36', CalendarDays, 'text-amber-400'],
  ['Registrations', '8,910', Ticket, 'text-emerald-400'],
  ['Courses', '24', GraduationCap, 'text-pink-400'],
];

/** Shared role-aware admin landing. KPIs are illustrative until the analytics
 *  API lands; the figures show the intended executive dashboard layout. */
export default function AdminOverview() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-wide text-ink-mid">{ROLE_LABEL[user?.role] || 'Console'}</div>
        <h1 className="text-2xl font-extrabold text-white">Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p className="text-sm text-ink-mid">Here's the program at a glance.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {KPIS.map(([label, value, Icon, color]) => (
          <div key={label} className="rounded-md border border-ink-line bg-ink-surface p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wide text-ink-mid">{label}</span>
              <Icon size={18} className={color} />
            </div>
            <div className="mt-2 font-display text-2xl font-extrabold text-white">{value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-md border border-dashed border-ink-line bg-ink-surface/50 p-5 text-sm text-ink-mid">
        <strong className="text-ink-hi">Modules in delivery:</strong> Analytics (charts, funnel, district heatmap),
        enterprise data tables (search/filter/export/bulk), applications pipeline, LMS, internships,
        certificates and the ⌘K command palette — designs in <code>docs/design/</code>, roadmap in
        <code>docs/audit/02-AUDIT-REPORT.md</code>. Your access is permission-scoped (left menu).
      </div>
    </div>
  );
}
