import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Loader2, Eye, EyeOff } from 'lucide-react';

const inputCls = 'w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20';

/**
 * Generic create/edit modal (LIGHT) driven by a field config.
 * fields: [{ name, label, type, options?, required?, placeholder?, help? }]
 *   type: text | textarea | number | select | checkbox | date | datetime | password
 */
export default function EntityForm({ open, onClose, title, fields, initial, onSubmit }) {
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showPw, setShowPw] = useState({});
  const [dynOpts, setDynOpts] = useState({}); // async-loaded select options keyed by field name

  useEffect(() => {
    if (!open) return;
    const seed = {};
    fields.forEach((f) => {
      let v = initial?.[f.name];
      if (f.type === 'checkbox') v = Boolean(v);
      if ((f.type === 'date' || f.type === 'datetime') && v) v = String(v).slice(0, f.type === 'date' ? 10 : 16);
      seed[f.name] = v ?? (f.type === 'checkbox' ? false : '');
    });
    setValues(seed);
    setError('');

    // Load any async select options (parent dropdowns for masters, etc.)
    setDynOpts({});
    fields.filter((f) => typeof f.optionsFrom === 'function').forEach((f) => {
      Promise.resolve(f.optionsFrom())
        .then((opts) => {
          setDynOpts((s) => ({ ...s, [f.name]: opts || [] }));
          // Pre-select when there's exactly one option (e.g. India as the only country).
          if (opts && opts.length === 1) {
            setValues((v) => (v[f.name] ? v : { ...v, [f.name]: opts[0].value }));
          }
        })
        .catch(() => setDynOpts((s) => ({ ...s, [f.name]: [] })));
    });
  }, [open, initial, fields]);

  const set = (name, v) => setValues((s) => ({ ...s, [name]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    for (const f of fields) {
      if (f.required && (values[f.name] === '' || values[f.name] == null)) { setError(`${f.label} is required`); return; }
    }
    setSaving(true);
    try { await onSubmit(values); onClose(); }
    catch (err) { setError(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
            transition={{ ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-e3">
            {/* Sticky header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X size={20} /></button>
            </div>

            <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
              {/* Scrollable body — only scrolls if the form is taller than the viewport */}
              <div className="scrollbar-slim-light grid gap-x-5 gap-y-4 overflow-y-auto px-6 py-5 sm:grid-cols-2">
                {error && <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">{error}</div>}

                {fields.map((f) => {
                  const span = (f.full || f.type === 'textarea') ? 'sm:col-span-2' : '';
                  return (
                    <div key={f.name} className={span}>
                      {f.type !== 'checkbox' && (
                        <label className="mb-1 block text-sm font-semibold text-slate-700">
                          {f.label}{f.required && <span className="text-red-500"> *</span>}
                        </label>
                      )}

                      {f.type === 'textarea' ? (
                        <textarea rows={3} className={inputCls} placeholder={f.placeholder}
                          value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
                      ) : f.type === 'select' ? (
                        <select className={inputCls} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)}
                          disabled={f.optionsFrom && !dynOpts[f.name]}>
                          <option value="">{f.optionsFrom && !dynOpts[f.name] ? 'Loading…' : 'Select…'}</option>
                          {(f.optionsFrom ? (dynOpts[f.name] || []) : f.options).map((o) => {
                            const val = typeof o === 'object' ? o.value : o;
                            const lab = typeof o === 'object' ? o.label : o;
                            return <option key={val} value={val}>{lab}</option>;
                          })}
                        </select>
                      ) : f.type === 'checkbox' ? (
                        <label className="flex h-full cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700">
                          <input type="checkbox" checked={!!values[f.name]} onChange={(e) => set(f.name, e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 accent-primary-600" />
                          {f.label}{f.help ? ` — ${f.help}` : ''}
                        </label>
                      ) : f.type === 'password' ? (
                        <div className="relative">
                          <input type={showPw[f.name] ? 'text' : 'password'} className={`${inputCls} pr-10`} placeholder={f.placeholder}
                            value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
                          <button type="button" tabIndex={-1} onClick={() => setShowPw((s) => ({ ...s, [f.name]: !s[f.name] }))}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                            {showPw[f.name] ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      ) : (
                        <input type={f.type === 'datetime' ? 'datetime-local' : (f.type || 'text')}
                          className={inputCls} placeholder={f.placeholder}
                          value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
                      )}
                      {f.help && f.type !== 'checkbox' && <p className="mt-1 text-xs text-slate-400">{f.help}</p>}
                    </div>
                  );
                })}
              </div>

              {/* Sticky footer */}
              <div className="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
                <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg bg-grad-brand px-5 py-2 text-sm font-semibold text-white shadow-brand disabled:opacity-50">
                  {saving && <Loader2 size={15} className="animate-spin" />} Save
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Lightweight confirm dialog (delete / deactivate) — light theme. */
export function ConfirmDialog({ open, title, message, confirmLabel = 'Confirm', danger, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  const go = async () => { setBusy(true); try { await onConfirm(); onClose(); } finally { setBusy(false); } };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.96 }} animate={{ scale: 1 }} exit={{ scale: 0.96, opacity: 0 }}
            className="relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-e3">
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">{message}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={go} disabled={busy}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${danger ? 'bg-red-600 hover:bg-red-500' : 'bg-grad-brand'}`}>
                {busy && <Loader2 size={15} className="animate-spin" />} {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
