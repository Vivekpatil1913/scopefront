import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement,
  PointElement, LineElement, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  TrendingUp, Star, Award, ListTodo, ArrowRight, ClipboardList,
  CalendarDays, Trophy, Rocket, BarChart3,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { studentService } from '../services/authService';
import { Panel, PanelHead, PanelBody } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import Counter from '../components/motion/Counter';
import { Stagger, StaggerItem } from '../components/motion/Reveal';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Tooltip, Legend, Filler);

const NAVY = 'linear-gradient(135deg,#2f49c0 0%,#1a2a73 60%,#16225e 100%)';
const DONUT = ['#2f49c0', '#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

/** Onboarding card for the first-login experience. */
function OnboardCard({ icon: Icon, title, count, available, emptyText, ctaText, ctaTo }) {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-e1">
      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-600"><Icon size={22} /></div>
      <h3 className="font-display font-bold text-slate-800">{title}</h3>
      {available ? (
        <>
          <p className="mt-1 flex-1 text-sm text-slate-500">
            <span className="font-bold text-slate-800">{count}</span> {count === 1 ? 'item' : 'items'} available right now.
          </p>
          <Link to={ctaTo} className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg px-3.5 py-2 text-sm font-semibold text-white" style={{ backgroundImage: NAVY }}>
            {ctaText} <ArrowRight size={15} />
          </Link>
        </>
      ) : (
        <p className="mt-1 flex-1 text-sm text-slate-500">{emptyText}</p>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [d, setD] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.dashboard().then(setD).catch(() => setD(null)).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="skeleton h-28 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-40 rounded-2xl" />)}</div>
      </div>
    );
  }

  const data = d || { points: 0, rank: null, rewardLevel: null, availableTasks: 0, upcomingEvents: 0, activity: [], breakdown: [] };
  const firstName = user?.name?.split(' ')[0] || 'there';
  const isNew = data.points === 0 && data.activity.length === 0;

  // ---------- FIRST-LOGIN / NEW STUDENT EXPERIENCE ----------
  if (isNew) {
    return (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl p-7 text-white shadow-e2 sm:p-9" style={{ backgroundImage: NAVY }}>
          <span className="pointer-events-none absolute -right-8 -top-10 h-44 w-44 rounded-full bg-white/10" />
          <span className="pointer-events-none absolute -bottom-12 left-16 h-40 w-40 rounded-full bg-white/[0.07]" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur"><Rocket size={13} /> Welcome aboard</span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">Welcome to the SCOPE Ambassador Program 🚀</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">
              Hi {firstName}, you've successfully joined the platform. Complete assigned tasks, participate in events,
              and earn points to climb the leaderboard and unlock Bronze → Platinum rewards.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold backdrop-blur">
              <Star size={15} /> Total Points: <Counter value={data.points} />
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-3 font-display text-lg font-bold text-slate-800">Get started</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <OnboardCard icon={ClipboardList} title="My Tasks"
              available={data.availableTasks > 0} count={data.availableTasks}
              emptyText="No tasks assigned yet. Your coordinator will assign tasks soon."
              ctaText="View Tasks" ctaTo="/dashboard/tasks" />
            <OnboardCard icon={CalendarDays} title="Events"
              available={data.upcomingEvents > 0} count={data.upcomingEvents}
              emptyText="No events available currently. Upcoming events will appear here."
              ctaText="Browse Events" ctaTo="/dashboard/events" />
            <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-e1">
              <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary-600"><Trophy size={22} /></div>
              <h3 className="font-display font-bold text-slate-800">Leaderboard</h3>
              <p className="mt-1 flex-1 text-sm text-slate-500">Rank not available yet. Complete tasks and earn points to enter the leaderboard.</p>
              <Link to="/dashboard/leaderboard" className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                View Leaderboard <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------- ACTIVE STUDENT DASHBOARD (real data, conditional) ----------
  const tiles = [];
  if (data.rank && data.points > 0) tiles.push({ label: 'State Rank', value: `#${data.rank}`, icon: TrendingUp, grad: 'from-primary-600 to-primary-800' });
  tiles.push({ label: 'Total Points', value: data.points, count: true, icon: Star, grad: 'from-secondary-600 to-secondary-800' });
  if (data.rewardLevel) tiles.push({ label: 'Reward Level', value: data.rewardLevel, icon: Award, grad: 'from-accent-500 to-accent-700' });
  if (data.availableTasks > 0) tiles.push({ label: 'Tasks Due', value: data.availableTasks, count: true, icon: ListTodo, grad: 'from-amber-500 to-amber-600' });

  const barData = {
    labels: data.activity.map((a) => a.label),
    datasets: [{ label: 'Points', data: data.activity.map((a) => a.value), backgroundColor: '#2f49c0', borderRadius: 8, maxBarThickness: 34 }],
  };
  const doughnutData = {
    labels: data.breakdown.map((b) => b.label),
    datasets: [{ data: data.breakdown.map((b) => b.value), backgroundColor: DONUT, borderWidth: 0 }],
  };
  const opts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { ticks: { color: '#64748b' } } } };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Your live progress in the Ambassador Program.</p>
      </div>

      <Stagger className={`grid gap-4 ${tiles.length >= 4 ? 'grid-cols-2 xl:grid-cols-4' : tiles.length === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
        {tiles.map((t) => (
          <StaggerItem key={t.label}>
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${t.grad} p-5 text-white shadow-e1`}>
              <t.icon className="absolute right-3 top-3 opacity-25" size={34} />
              <div className="text-xs font-semibold uppercase tracking-wide opacity-90">{t.label}</div>
              <div className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                {t.count ? <Counter value={Number(t.value)} /> : t.value}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHead><h3 className="font-bold">Points Activity</h3></PanelHead>
          <PanelBody>
            {data.activity.length > 0
              ? <div className="h-72"><Bar data={barData} options={opts} /></div>
              : <EmptyState compact icon={BarChart3} title="No activity available yet" description="Earn points from tasks and events to see your monthly activity here." />}
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHead><h3 className="font-bold">Points Breakdown</h3></PanelHead>
          <PanelBody>
            {data.breakdown.length > 0
              ? <div className="grid h-72 place-items-center"><Doughnut data={doughnutData} options={{ ...opts, scales: {}, cutout: '64%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, color: '#475569' } } } }} /></div>
              : <EmptyState compact icon={Star} title="No points earned yet" description="Your points by source will appear here once you start earning." />}
          </PanelBody>
        </Panel>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Panel className="md:col-span-2">
          <PanelHead><h3 className="font-bold">Your Journey</h3></PanelHead>
          <PanelBody>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-500">
              <li>Complete assigned campus & social tasks to earn points.</li>
              <li>Attend events and workshops for participation points.</li>
              <li>Climb the college → district → state leaderboards.</li>
              <li>Unlock Bronze → Silver → Gold → Platinum rewards.</li>
            </ol>
          </PanelBody>
        </Panel>
        <Panel className="grid place-items-center p-6 text-center">
          <div>
            <div className="font-display text-5xl font-extrabold text-primary-600"><Counter value={data.availableTasks} /></div>
            <div className="mt-1 text-sm text-slate-500">Tasks available</div>
            <Link to="/dashboard/tasks" className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundImage: NAVY }}>
              View Tasks <ArrowRight size={16} />
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}
