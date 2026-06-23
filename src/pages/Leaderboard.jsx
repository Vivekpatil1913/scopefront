import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';
import { leaderboardService } from '../services/authService';
import { Panel, PanelBody } from '../components/ui/Card';

const rankRing = { 1: 'ring-amber-400', 2: 'ring-slate-300', 3: 'ring-orange-400' };
const pedestal = { 1: 'from-amber-300 to-amber-500 h-32', 2: 'from-slate-200 to-slate-400 h-24', 3: 'from-orange-300 to-orange-500 h-20' };

export default function Leaderboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { leaderboardService.state().then(setRows).catch(() => {}).finally(() => setLoading(false)); }, []);

  return (
    <div className="container-x py-10">
      <div className="mb-8 text-center">
        <div className="eyebrow mb-1">Maharashtra</div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">🏆 State Leaderboard</h1>
        <p className="mt-2 text-slate-500">Top performing student ambassadors across the state.</p>
      </div>

      {!loading && rows.length >= 3 && (
        <div className="mx-auto mb-8 flex max-w-xl items-end justify-center gap-3 sm:gap-5">
          {[rows[1], rows[0], rows[2]].map((r, i) => {
            const rank = r.rank_no;
            return (
              <motion.div key={r.user_id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }} className="flex flex-1 flex-col items-center">
                {rank === 1 && <Crown className="mb-1 text-amber-400" />}
                <div className={`grid h-12 w-12 place-items-center rounded-full bg-primary-100 font-bold text-primary-700 ring-4 ${rankRing[rank]}`}>{r.name[0]}</div>
                <div className="mt-2 truncate text-sm font-semibold">{r.name.split(' ')[0]}</div>
                <div className="points-pill my-1.5">{r.points}</div>
                <div className={`grid w-full place-items-start justify-center rounded-t-lg bg-gradient-to-b pt-2 font-display text-xl font-extrabold text-white ${pedestal[rank]}`}>#{rank}</div>
              </motion.div>
            );
          })}
        </div>
      )}

      <Panel>
        <PanelBody className="p-0 sm:p-2">
          {loading ? (
            <div className="space-y-2 p-4">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-12 w-full" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                    <th className="px-4 py-3">Rank</th><th className="px-4 py-3">Ambassador</th>
                    <th className="px-4 py-3">College</th><th className="px-4 py-3">District</th>
                    <th className="px-4 py-3 text-right">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.user_id} className="border-b border-slate-100 transition hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-extrabold ${r.rank_no <= 3 ? 'bg-grad-gold text-amber-950' : 'bg-slate-100 text-slate-600'}`}>{r.rank_no}</span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{r.name}</td>
                      <td className="px-4 py-3 text-slate-500">{r.college || '—'}</td>
                      <td className="px-4 py-3 text-slate-500">{r.district || '—'}</td>
                      <td className="px-4 py-3 text-right"><span className="points-pill">{r.points}</span></td>
                    </tr>
                  ))}
                  {!rows.length && <tr><td colSpan="5" className="px-4 py-8 text-center text-slate-400">No data yet.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </PanelBody>
      </Panel>
    </div>
  );
}
