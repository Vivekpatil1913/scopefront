import { useEffect, useState } from 'react';
import { Link2, Paperclip, FileText, Check, X, Inbox } from 'lucide-react';
import { taskService } from '../../services/authService';
import { useToast } from '../../contexts/ToastContext';

/** Admin task-submission review (LIGHT) — shows each student's proof. */
export default function ReviewQueue() {
  const notify = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = () => { setLoading(true); taskService.pending().then(setItems).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const decide = async (id, status) => {
    setBusyId(id);
    try {
      await taskService.review(id, { status });
      notify.success(status === 'approved' ? 'Approved — points awarded' : 'Submission rejected');
      load();
    } catch (err) { notify.error(err.response?.data?.message || 'Action failed'); }
    finally { setBusyId(null); }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Review Queue</h1>
        <p className="text-sm text-slate-500">Student task submissions awaiting your review.</p>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-100" />)}</div>
      ) : !items.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-slate-400 shadow-e1">
          <Inbox size={30} className="mx-auto mb-2 opacity-50" /> Nothing pending. Great job! 🎉
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((s) => (
            <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-e1">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-bold text-slate-900">{s.task_title}</div>
                  <div className="text-sm text-slate-500">{s.user_name} · {s.user_email}</div>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-700">+{s.task_points} pts</span>
              </div>

              <div className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                {s.note ? (
                  <div className="flex gap-2 text-sm text-slate-700"><FileText size={15} className="mt-0.5 shrink-0 text-slate-400" /> <span className="whitespace-pre-line">{s.note}</span></div>
                ) : <div className="text-sm text-slate-400">No note provided.</div>}

                {(s.proofs || []).map((p, i) => (
                  <a key={i} href={p.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:underline">
                    {p.type === 'link' ? <Link2 size={15} /> : <Paperclip size={15} />}
                    {p.type === 'link' ? p.url : `Attachment (${p.type || 'file'})`}
                  </a>
                ))}
              </div>

              <div className="mt-3 flex justify-end gap-2">
                <button disabled={busyId === s.id} onClick={() => decide(s.id, 'rejected')}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50">
                  <X size={15} /> Reject
                </button>
                <button disabled={busyId === s.id} onClick={() => decide(s.id, 'approved')}
                  className="flex items-center gap-1.5 rounded-lg bg-grad-brand px-4 py-1.5 text-sm font-semibold text-white shadow-brand disabled:opacity-50">
                  <Check size={15} /> Approve &amp; award points
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
