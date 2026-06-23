import { useEffect, useState } from 'react';
import { ShieldCheck, Users } from 'lucide-react';
import { adminService } from '../../services/adminService';

/** Roles & Permissions overview (RBAC) — light theme. */
export default function AdminSettings() {
  const [data, setData] = useState({ roles: [], permissions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminService.roles().then(setData).catch(() => {}).finally(() => setLoading(false)); }, []);

  const byModule = (data.permissions || []).reduce((acc, p) => {
    (acc[p.module] = acc[p.module] || []).push(p); return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Settings — Roles &amp; Permissions</h1>
        <p className="text-sm text-slate-500">Role-based access control across the platform.</p>
      </div>

      {loading ? <div className="h-32 animate-pulse rounded-2xl bg-slate-100" /> : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.roles.map((r) => (
              <div key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-e1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold capitalize text-slate-900">{r.display_name}</h3>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">L{r.level}</span>
                </div>
                <div className="mt-3 flex gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-primary-600" /> {r.permission_count} perms</span>
                  <span className="flex items-center gap-1"><Users size={14} className="text-emerald-600" /> {r.users} users</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-e1">
            <h3 className="mb-4 font-bold text-slate-900">Permissions ({data.permissions.length})</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(byModule).map(([mod, perms]) => (
                <div key={mod}>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">{mod}</div>
                  <div className="space-y-1">
                    {perms.map((p) => (
                      <div key={p.id} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-500" /> {p.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
