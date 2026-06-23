import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Search, Users, Check, Loader2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { taskService } from '../../services/authService';
import { useToast } from '../../contexts/ToastContext';

/** Assign / de-assign a task to ambassadors. Toggling and saving applies the diff. */
export default function AssignTaskModal({ open, task, onClose, onDone }) {
  const notify = useToast();
  const [list, setList] = useState([]);
  const [assigned, setAssigned] = useState(new Set()); // currently-persisted assignees
  const [selected, setSelected] = useState(new Set()); // desired state
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open || !task) return undefined;
    setLoading(true); setSearch('');
    Promise.all([adminService.list('ambassadors', { limit: 200 }), taskService.assignees(task.id)])
      .then(([res, ids]) => {
        const set = new Set((ids || []).map(Number));
        setList(res.data || []); setAssigned(set); setSelected(new Set(set));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
    return undefined;
  }, [open, task]);

  const filtered = list.filter((a) => !search
    || a.name?.toLowerCase().includes(search.toLowerCase())
    || a.email?.toLowerCase().includes(search.toLowerCase()));
  const toggle = (id) => setSelected((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const toAdd = [...selected].filter((id) => !assigned.has(id));
  const toRemove = [...assigned].filter((id) => !selected.has(id));
  const dirty = toAdd.length || toRemove.length;

  const save = async () => {
    if (!dirty) { onClose(); return; }
    setSaving(true);
    try {
      let r;
      if (toAdd.length) r = await taskService.assign(task.id, { userIds: toAdd });
      if (toRemove.length) r = await taskService.unassign(task.id, { userIds: toRemove });
      notify.success(`Saved — ${toAdd.length} added, ${toRemove.length} removed`);
      onDone?.(r); onClose();
    } catch (e) { notify.error(e.response?.data?.message || 'Update failed'); }
    finally { setSaving(false); }
  };

  const assignAll = async () => {
    setSaving(true);
    try { const r = await taskService.assign(task.id, { all: true }); notify.success(`Assigned to all ambassadors (${r.total} total)`); onDone?.(r); onClose(); }
    catch (e) { notify.error(e.response?.data?.message || 'Assign failed'); }
    finally { setSaving(false); }
  };

  return (
    <AnimatePresence>
      {open && task && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 z-50 bg-slate-900/50" />
          <div className="fixed inset-0 z-50 grid place-items-center p-4" onClick={onClose}>
            <motion.div initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ ease: [0.16, 1, 0.3, 1] }} onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-e3">
              <div className="flex items-start justify-between border-b border-slate-100 p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-50 text-primary-600"><Users size={20} /></span>
                  <div>
                    <h3 className="font-bold text-slate-900">Assign Task</h3>
                    <p className="text-sm text-slate-500">{task.title}</p>
                  </div>
                </div>
                <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><X size={18} /></button>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                  <Search size={15} className="text-slate-400" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search ambassadors…"
                    className="w-full bg-transparent text-slate-700 placeholder:text-slate-400 focus:outline-none" />
                </div>
                <span className="shrink-0 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">{selected.size} selected</span>
              </div>

              <div className="flex-1 overflow-y-auto p-2">
                {loading ? (
                  <div className="grid place-items-center py-12 text-slate-400"><Loader2 className="animate-spin" /></div>
                ) : !filtered.length ? (
                  <div className="py-12 text-center text-sm text-slate-400">No ambassadors found.</div>
                ) : filtered.map((a) => {
                  const isSel = selected.has(a.id);
                  const wasAssigned = assigned.has(a.id);
                  return (
                    <button key={a.id} type="button" onClick={() => toggle(a.id)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50">
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${isSel ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300'}`}>
                        {isSel && <Check size={13} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-800">{a.name}</span>
                        <span className="block truncate text-xs text-slate-400">{a.email}{a.college ? ` · ${a.college}` : ''}</span>
                      </span>
                      {wasAssigned && (isSel
                        ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">Assigned</span>
                        : <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-600">Removing</span>)}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-100 p-4">
                <button onClick={assignAll} disabled={saving}
                  className="text-sm font-semibold text-primary-600 hover:underline disabled:opacity-50">Assign to all</button>
                <div className="flex items-center gap-3">
                  {dirty ? <span className="text-xs font-semibold text-slate-500">+{toAdd.length} / −{toRemove.length}</span> : null}
                  <button onClick={save} disabled={saving || !dirty}
                    className="flex items-center gap-1.5 rounded-xl bg-grad-brand px-4 py-2.5 text-sm font-semibold text-white shadow-brand disabled:opacity-50">
                    {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />} Save
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
