import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, UploadCloud, Link2, FileText, Loader2, CheckCircle2 } from 'lucide-react';
import { taskService, uploadService } from '../services/authService';

const fmtSize = (b) => (b > 1024 * 1024 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`);

/**
 * Task submission modal — note (textarea) + Git/website URL + file upload.
 * Uploads the file first (if any), then posts the submission for admin review.
 */
export default function TaskSubmitModal({ task, open, onClose, onSubmitted }) {
  const [note, setNote] = useState('');
  const [link, setLink] = useState('');
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  useEffect(() => { if (open) { setNote(''); setLink(''); setFile(null); setError(''); } }, [open]);

  const submit = async () => {
    setError('');
    if (!note.trim() && !link.trim() && !file) {
      setError('Add a note, a link, or a file as proof.'); return;
    }
    if (link && !/^https?:\/\//i.test(link.trim())) {
      setError('Link must start with http:// or https://'); return;
    }
    setBusy(true);
    try {
      let fileUrl; let fileType;
      if (file) {
        const up = await uploadService.file(file);
        fileUrl = up.url; fileType = up.type;
      }
      await taskService.submit(task.id, { note: note.trim() || null, link: link.trim() || null, fileUrl, fileType });
      onSubmitted?.();
      onClose();
    } catch (e) {
      setError(e.response?.data?.message || 'Submission failed');
    } finally { setBusy(false); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
            transition={{ ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-e3">
            <div className="mb-1 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Submit Task</h3>
                <p className="text-sm text-slate-500">{task?.title} · <span className="font-semibold text-amber-600">+{task?.points} pts</span></p>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>

            {error && <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

            <div className="mt-4 grid gap-4">
              {/* Note */}
              <div>
                <label className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-slate-700"><FileText size={14} /> Note / Description</label>
                <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)}
                  placeholder="Describe what you did to complete this task…"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15" />
              </div>

              {/* Link */}
              <div>
                <label className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-slate-700"><Link2 size={14} /> Git / Website / Drive URL</label>
                <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://github.com/you/repo or any proof link"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15" />
              </div>

              {/* File upload */}
              <div>
                <label className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-slate-700"><UploadCloud size={14} /> Attachment (optional)</label>
                <input ref={fileRef} type="file" className="hidden"
                  accept=".png,.jpg,.jpeg,.gif,.webp,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip"
                  onChange={(e) => setFile(e.target.files?.[0] || null)} />
                {file ? (
                  <div className="flex items-center justify-between rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm">
                    <span className="flex items-center gap-2 text-slate-700"><CheckCircle2 size={16} className="text-success" /> {file.name} <span className="text-slate-400">({fmtSize(file.size)})</span></span>
                    <button onClick={() => setFile(null)} className="text-slate-400 hover:text-red-600"><X size={16} /></button>
                  </div>
                ) : (
                  <button onClick={() => fileRef.current?.click()}
                    className="flex w-full flex-col items-center gap-1 rounded-lg border-2 border-dashed border-slate-200 px-3 py-5 text-sm text-slate-500 hover:border-primary-400 hover:bg-slate-50">
                    <UploadCloud size={22} className="text-slate-400" />
                    Click to upload a file <span className="text-xs text-slate-400">Images, PDF, DOC, PPT, ZIP · max 5MB</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={submit} disabled={busy}
                className="flex items-center gap-2 rounded-lg bg-grad-brand px-5 py-2 text-sm font-semibold text-white shadow-brand disabled:opacity-50">
                {busy && <Loader2 size={15} className="animate-spin" />} Submit for Review
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
