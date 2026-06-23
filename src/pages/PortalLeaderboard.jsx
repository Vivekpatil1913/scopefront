import { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { leaderboardService } from '../services/authService';
import EmptyState from '../components/ui/EmptyState';

const medal = ['🥇', '🥈', '🥉'];

/** Leaderboard INSIDE the student portal — never redirects to the public website. */
export default function PortalLeaderboard() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    leaderboardService.state().then(setRows).catch(() => setRows([])).finally(() => setLoading(false));
  }, []);

  const myPoints = user?.total_points ?? 0;
  const me = rows.find((r) => r.user_id === user?.id);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Leaderboard</h1>
        <p className="text-sm text-slate-500">Statewide ranking of ambassadors by points earned.</p>
      </div>

      {/* Your status */}
      {myPoints <= 0 ? (
        <EmptyState
          emoji="🏆"
          title="You are not ranked yet"
          description="Complete tasks and participate in events to earn points and join the leaderboard."
        />
      ) : (
        <div className="flex items-center justify-between rounded-2xl p-5 text-white shadow-e1" style={{ backgroundImage: 'linear-gradient(135deg,#2f49c0,#16225e)' }}>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide opacity-85">Your rank</div>
            <div className="font-display text-3xl font-extrabold">{me ? `#${me.rank_no}` : 'Unranked'}</div>
          </div>
          <div className="text-right">
            <div className="text-xs font-semibold uppercase tracking-wide opacity-85">Your points</div>
            <div className="font-display text-3xl font-extrabold">{myPoints}</div>
          </div>
        </div>
      )}

      {/* Top ambassadors board */}
      {loading ? (
        <div className="space-y-2">{[...Array(6)].map((_, i) => <div key={i} className="skeleton h-12 w-full rounded-xl" />)}</div>
      ) : rows.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-e1">
          <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3.5">
            <Trophy size={18} className="text-amber-500" />
            <h3 className="font-bold text-slate-800">Top Ambassadors</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50/70 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
              <tr><th className="px-5 py-2.5">Rank</th><th className="px-5 py-2.5">Ambassador</th><th className="hidden px-5 py-2.5 sm:table-cell">College</th><th className="px-5 py-2.5 text-right">Points</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const mine = r.user_id === user?.id;
                return (
                  <tr key={r.user_id} className={`border-t border-slate-100 ${mine ? 'bg-primary-50/60' : 'hover:bg-slate-50'}`}>
                    <td className="px-5 py-3 font-bold text-slate-700">{medal[r.rank_no - 1] || `#${r.rank_no}`}</td>
                    <td className="px-5 py-3 font-semibold text-slate-800">{r.name}{mine && <span className="ml-2 rounded-full bg-primary-100 px-2 py-0.5 text-[11px] font-bold text-primary-700">You</span>}</td>
                    <td className="hidden px-5 py-3 text-slate-500 sm:table-cell">{r.college || '—'}</td>
                    <td className="px-5 py-3 text-right font-bold text-amber-600 tabular-nums">{r.points}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState compact emoji="📊" title="Leaderboard is empty" description="As ambassadors start earning points, rankings will appear here." />
      )}
    </div>
  );
}
