import { AnimatePresence, motion } from 'framer-motion';
import { X, FileText, Link2, Paperclip, CheckCircle2, XCircle, Clock } from 'lucide-react';

const statusMeta = {
  pending: { icon: Clock, cls: 'bg-amber-100 text-amber-700', label: 'Pending review' },
  approved: { icon: CheckCircle2, cls: 'bg-emerald-100 text-emerald-700', label: 'Approved' },
  rejected: { icon: XCircle, cls: 'bg-red-100 text-red-700', label: 'Rejected' },
  resubmit: { icon: Clock, cls: 'bg-sky-100 text-sky-700', label: 'Resubmit requested' },
};

const fmt = (v) => (v ? new Date(v).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—');

/** Read-only view of what the student submitted for a task + the review outcome. */
export default function SubmissionViewModal({ open, submission, onClose }) {
  const s = submission || {};
  const meta = statusMeta[s.status] || statusMeta.pending;
  const Icon = meta.icon;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
            transition={{ ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-e3">
            <div className="mb-1 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Your Submission</h3>
                <p className="text-sm text-slate-500">{s.task_title}</p>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${meta.cls}`}>
                <Icon size={14} /> {meta.label}
              </span>
              {s.status === 'approved' && s.awarded_points != null && (
                <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-700">+{s.awarded_points} points awarded</span>
              )}
              <span className="text-xs text-slate-400">Submitted {fmt(s.created_at)}</span>
            </div>

            {/* Note */}
            <div className="mt-4">
              <div className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-slate-700"><FileText size={14} /> Note</div>
              <p className="whitespace-pre-line rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                {s.note || <span className="text-slate-400">No note provided.</span>}
              </p>
            </div>

            {/* Proofs */}
            {(s.proofs || []).length > 0 && (
              <div className="mt-4">
                <div className="mb-1 text-sm font-semibold text-slate-700">Attachments & links</div>
                <div className="space-y-2">
                  {s.proofs.map((p, i) => (
                    <a key={i} href={p.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-primary-600 hover:bg-slate-50">
                      {p.type === 'link' ? <Link2 size={15} /> : <Paperclip size={15} />}
                      {p.type === 'link' ? p.url : `Attachment (${p.type || 'file'})`}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Reviewer feedback */}
            {s.review_notes && (
              <div className="mt-4">
                <div className="mb-1 text-sm font-semibold text-slate-700">Reviewer feedback</div>
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">{s.review_notes}</p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button onClick={onClose} className="rounded-lg bg-grad-brand px-5 py-2 text-sm font-semibold text-white shadow-brand">Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
