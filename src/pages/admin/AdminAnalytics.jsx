import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Users, TrendingUp, Building2, CalendarDays, Ticket, GraduationCap,
  Briefcase, Award, CheckSquare, ClipboardList, ArrowRight,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../contexts/AuthContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const ROLE_LABEL = {
  super_admin: 'Super Admin', state_coordinator: 'State Coordinator',
  district_lead: 'District Lead', college_coordinator: 'College Coordinator', trainer: 'Trainer',
};

const KPI_DEFS = [
  ['total_users', 'Total Users', Users, 'bg-blue-50 text-blue-600'],
  ['active_ambassadors', 'Active Ambassadors', TrendingUp, 'bg-emerald-50 text-emerald-600'],
  ['colleges', 'Colleges', Building2, 'bg-violet-50 text-violet-600'],
  ['events', 'Events', CalendarDays, 'bg-amber-50 text-amber-600'],
  ['registrations', 'Registrations', Ticket, 'bg-sky-50 text-sky-600'],
  ['courses', 'Courses', GraduationCap, 'bg-pink-50 text-pink-600'],
  ['internships', 'Internships', Briefcase, 'bg-cyan-50 text-cyan-600'],
  ['certificates', 'Certificates', Award, 'bg-rose-50 text-rose-600'],
];

const QUICK = [
  ['/admin/ambassadors', 'Ambassadors', Users, 'user.view'],
  ['/admin/applications', 'Applications', ClipboardList, 'application.view'],
  ['/admin/tasks', 'Tasks', CheckSquare, 'task.view'],
  ['/admin/events', 'Events', CalendarDays, 'event.view'],
  ['/admin/lms', 'LMS', GraduationCap, 'lms.manage'],
  ['/admin/internships', 'Internships', Briefcase, 'internship.manage'],
  ['/admin/certificates', 'Certificates', Award, 'certificate.issue'],
];

const AXIS = '#64748b';

export default function AdminAnalytics() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const can = (p) => !p || user?.role === 'super_admin' || (user?.permissions || []).includes(p);

  useEffect(() => { adminService.stats().then(setData).catch(() => {}); }, []);
  const s = data?.stats || {};

  const donut = {
    labels: (data?.byStream || []).map((x) => x.label),
    datasets: [{ data: (data?.byStream || []).map((x) => x.value),
      backgroundColor: ['#2563EB', '#7C3AED', '#06B6D4', '#10B981', '#F59E0B', '#EC4899', '#94A3B8'], borderWidth: 0 }],
  };
  const bar = {
    labels: (data?.byDistrict || []).slice(0, 8).map((x) => x.label),
    datasets: [{ label: 'Ambassadors', data: (data?.byDistrict || []).slice(0, 8).map((x) => x.value),
      backgroundColor: '#2f49c0', borderRadius: 6, maxBarThickness: 28 }],
  };
  const baseOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: AXIS } } } };
  const barOpts = {
    ...baseOpts, plugins: { legend: { display: false } },
    scales: { x: { ticks: { color: AXIS }, grid: { display: false } }, y: { ticks: { color: AXIS }, grid: { color: 'rgba(15,23,42,.06)' } } },
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-slate-400">{ROLE_LABEL[user?.role] || 'Console'} · Analytics</div>
        <h1 className="text-2xl font-extrabold text-slate-900">Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p className="text-sm text-slate-500">Live program metrics from the database.</p>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {KPI_DEFS.map(([key, label, Icon, cls]) => (
          <div key={key} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-e1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</span>
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${cls}`}><Icon size={18} /></span>
            </div>
            <div className="mt-2 font-display text-2xl font-extrabold text-slate-900 tabular">
              {data ? (s[key] ?? 0).toLocaleString('en-IN') : '—'}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-e1 lg:col-span-2">
          <h3 className="mb-3 font-bold text-slate-900">Ambassadors by District</h3>
          <div className="h-72">{data ? <Bar data={bar} options={barOpts} /> : <div className="h-full animate-pulse rounded bg-slate-100" />}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-e1">
          <h3 className="mb-3 font-bold text-slate-900">By Stream</h3>
          <div className="grid h-72 place-items-center">{data ? <Doughnut data={donut} options={{ ...baseOpts, cutout: '62%' }} /> : <div className="h-full w-full animate-pulse rounded bg-slate-100" />}</div>
        </div>
      </div>

      {/* Quick links */}
      <div>
        <h3 className="mb-3 font-bold text-slate-900">Manage</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {QUICK.filter(([, , , p]) => can(p)).map(([to, label, Icon]) => (
            <Link key={to} to={to} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-e1 transition hover:border-primary-300 hover:shadow-e2">
              <span className="flex items-center gap-2.5 font-semibold text-slate-700"><Icon size={18} className="text-primary-600" /> {label}</span>
              <ArrowRight size={16} className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-primary-600" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
