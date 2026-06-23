import { useEffect, useState, useCallback } from 'react';
import {
  Search, ChevronLeft, ChevronRight, Download, Inbox, Plus, Pencil, Trash2,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import EntityForm, { ConfirmDialog } from './EntityForm';

/** On/off switch (activate / deactivate). */
function ToggleSwitch({ active, onClick, title }) {
  return (
    <button type="button" role="switch" aria-checked={active} title={title} onClick={onClick}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${active ? 'bg-emerald-500' : 'bg-slate-300'}`}>
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${active ? 'translate-x-4' : 'translate-x-0.5'}`} />
    </button>
  );
}

/**
 * Reusable enterprise table — LIGHT (SCOPE) theme: white card, slate text.
 *   entity · columns · title · subtitle · crud (optional)
 */
export default function DataTable({ entity, columns, title, subtitle, searchPlaceholder = 'Search…', crud, extraActions = [], refreshKey = 0 }) {
  const { user } = useAuth();
  const notify = useToast();
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0, limit: 20 });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ open: false, row: null });
  const [confirm, setConfirm] = useState(null);
  const [statusConfirm, setStatusConfirm] = useState(null);

  const can = (perm) => !perm || user?.role === 'super_admin' || (user?.permissions || []).includes(perm);

  const load = useCallback(() => {
    setLoading(true);
    adminService.list(entity, { search: search || undefined, page, limit: 20 })
      .then((res) => { setRows(res.data || []); setMeta(res.meta || {}); })
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, [entity, search, page, refreshKey]);
  useEffect(() => { load(); }, [load]);

  const onSearch = (v) => { setSearch(v); setPage(1); };
  const name = (row) => (crud?.labelOf ? crud.labelOf(row) : row.name || row.title || `#${row.id}`);

  const saveForm = async (values) => {
    if (form.row) { await adminService.update(entity, form.row.id, values); notify.success(`${name(form.row)} updated`); }
    else { const created = await adminService.create(entity, values); notify.success(`${name(created)} created`); }
    load();
  };
  const openEdit = async (row) => {
    try { const full = await adminService.getOne(entity, row.id); setForm({ open: true, row: full }); }
    catch { setForm({ open: true, row }); }
  };
  const toggleActive = async (row) => {
    const active = crud.isActive(row);
    try { await adminService.setStatus(entity, row.id, !active); notify.success(`${name(row)} ${active ? 'deactivated' : 'activated'}`); load(); }
    catch (e) { notify.error(e.response?.data?.message || 'Action failed'); }
  };
  const doDelete = async (row) => {
    try { await adminService.remove(entity, row.id); notify.success(`${name(row)} deleted`); load(); }
    catch (e) { notify.error(e.response?.data?.message || 'Delete failed'); }
  };

  const exportCsv = () => {
    const header = columns.map((c) => c.label).join(',');
    const body = rows.map((r) => columns.map((c) => {
      const raw = c.exportValue ? c.exportValue(r) : r[c.key];
      return `"${String(raw ?? '').replace(/"/g, '""')}"`;
    }).join(',')).join('\n');
    const blob = new Blob([`${header}\n${body}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `${entity}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const visibleExtra = extraActions.filter((a) => can(a.perm));
  const showActions = (crud && (can(crud.perms.update) || can(crud.perms.remove))) || visibleExtra.length > 0;
  const allCols = showActions ? [...columns, { key: '__actions', label: 'Actions', align: 'right' }] : columns;

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-50 text-primary-600">
            <Search size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>
            {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
          </div>
        </div>
        {crud && crud.fields && !crud.noCreate && can(crud.perms.create) && (
          <button onClick={() => setForm({ open: true, row: null })}
            className="flex items-center gap-1.5 rounded-xl bg-grad-brand px-4 py-2.5 text-sm font-semibold text-white shadow-brand hover:brightness-110">
            <Plus size={16} /> New {crud.singular || ''}
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-e1">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">
          <span className="rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">{meta.total ?? 0} total</span>
          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
              <Search size={15} className="text-slate-400" />
              <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder={searchPlaceholder}
                className="w-40 bg-transparent text-slate-700 placeholder:text-slate-400 focus:outline-none sm:w-56" />
            </div>
            <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
              <Download size={15} /> Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                {allCols.map((c) => <th key={c.key} className={`px-4 py-3 ${c.align === 'right' ? 'text-right' : ''}`}>{c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(6)].map((_, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    {allCols.map((c) => <td key={c.key} className="px-4 py-3.5"><div className="h-4 w-24 animate-pulse rounded bg-slate-100" /></td>)}
                  </tr>
                ))
              ) : rows.length ? rows.map((row, i) => (
                <tr key={row.id ?? i} className="border-b border-slate-100 transition hover:bg-slate-50">
                  {columns.map((c) => (
                    <td key={c.key} className={`px-4 py-3.5 ${c.align === 'right' ? 'text-right' : ''} ${c.className || 'text-slate-700'}`}>
                      {c.render ? c.render(row) : (row[c.key] ?? '—')}
                    </td>
                  ))}
                  {showActions && (
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2.5">
                        {visibleExtra.map((a) => (
                          <button key={a.title} onClick={() => a.onClick(row)} title={a.title}
                            className="rounded-lg p-1.5 text-primary-600 hover:bg-primary-50"><a.icon size={16} /></button>
                        ))}
                        {crud?.isActive && can(crud.perms.update) && (
                          <ToggleSwitch active={crud.isActive(row)} title={crud.isActive(row) ? 'Deactivate' : 'Activate'} onClick={() => setStatusConfirm(row)} />
                        )}
                        {crud?.fields && can(crud.perms.update) && (
                          <button onClick={() => openEdit(row)} title="Edit" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"><Pencil size={16} /></button>
                        )}
                        {crud && can(crud.perms.remove) && (
                          <button onClick={() => setConfirm(row)} title="Delete" className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              )) : (
                <tr><td colSpan={allCols.length} className="px-4 py-14 text-center text-slate-400">
                  <Inbox size={28} className="mx-auto mb-2 opacity-50" /> No records found.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-slate-100 p-4 text-sm text-slate-500">
          <span>Page {meta.page || 1} of {meta.totalPages || 1}</span>
          <div className="flex gap-2">
            <button disabled={(meta.page || 1) <= 1} onClick={() => setPage((p) => p - 1)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40 hover:bg-slate-50"><ChevronLeft size={15} /> Prev</button>
            <button disabled={(meta.page || 1) >= (meta.totalPages || 1)} onClick={() => setPage((p) => p + 1)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40 hover:bg-slate-50">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      {crud && crud.fields && (
        <EntityForm
          open={form.open} onClose={() => setForm({ open: false, row: null })}
          title={`${form.row ? 'Edit' : 'New'} ${crud.singular || entity}`}
          fields={crud.fields}
          initial={form.row ? (crud.toEditValues ? crud.toEditValues(form.row) : form.row) : null}
          onSubmit={saveForm}
        />
      )}
      <ConfirmDialog
        open={!!statusConfirm}
        title={statusConfirm && crud?.isActive(statusConfirm) ? 'Deactivate record?' : 'Activate record?'}
        confirmLabel={statusConfirm && crud?.isActive(statusConfirm) ? 'Deactivate' : 'Activate'}
        message={statusConfirm ? `"${name(statusConfirm)}" will be ${crud.isActive(statusConfirm) ? 'deactivated and hidden from users' : 'activated and made visible'}.` : ''}
        onConfirm={() => toggleActive(statusConfirm)} onClose={() => setStatusConfirm(null)}
      />
      <ConfirmDialog
        open={!!confirm} danger confirmLabel="Delete" title="Delete record?"
        message={confirm ? `"${name(confirm)}" will be soft-deleted (recoverable in the database). Continue?` : ''}
        onConfirm={() => doDelete(confirm)} onClose={() => setConfirm(null)}
      />
    </div>
  );
}

/** Light status pill (SCOPE-style). */
export function StatusPill({ value }) {
  const map = {
    active: 'bg-emerald-100 text-emerald-700', published: 'bg-emerald-100 text-emerald-700',
    open: 'bg-emerald-100 text-emerald-700', selected: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700', submitted: 'bg-amber-100 text-amber-700',
    shortlisted: 'bg-sky-100 text-sky-700', applied: 'bg-sky-100 text-sky-700',
    draft: 'bg-slate-100 text-slate-600', inactive: 'bg-slate-100 text-slate-600', closed: 'bg-slate-100 text-slate-600',
    suspended: 'bg-red-100 text-red-700', rejected: 'bg-red-100 text-red-700',
  };
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${map[value] || 'bg-slate-100 text-slate-600'}`}>{value || '—'}</span>;
}
