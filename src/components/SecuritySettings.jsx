import { useEffect, useState } from 'react';
import { Monitor, LogOut, ShieldCheck, History } from 'lucide-react';
import { authService } from '../services/authService';
import { Panel, PanelHead, PanelBody } from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';

function fmt(iso) {
  return iso ? new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
}

/** Active devices/sessions + login history with revoke controls. */
export default function SecuritySettings() {
  const [sessions, setSessions] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const load = () => {
    setLoading(true);
    Promise.all([authService.sessions(), authService.loginHistory()])
      .then(([s, h]) => { setSessions(s); setHistory(h); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const revoke = async (id) => {
    setMsg('');
    try { await authService.revokeSession(id); setMsg('Session revoked.'); load(); }
    catch (e) { setMsg(e.response?.data?.message || 'Failed'); }
  };
  const revokeAll = async () => {
    setMsg('');
    try { await authService.revokeAllSessions(); window.location.href = '/login'; }
    catch (e) { setMsg(e.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel>
        <PanelHead>
          <h3 className="flex items-center gap-2 font-bold"><Monitor size={18} /> Active Sessions</h3>
          <Button size="sm" variant="ghost" onClick={revokeAll}><LogOut size={15} /> Logout all</Button>
        </PanelHead>
        <PanelBody>
          {msg && <div className="mb-3 rounded bg-primary-50 px-3 py-2 text-sm text-primary-700">{msg}</div>}
          {loading ? <div className="skeleton h-20 w-full" /> : sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0">
              <div>
                <div className="flex items-center gap-2 font-medium text-slate-800">
                  {(s.device_info || 'Unknown device').slice(0, 42)}
                  {s.is_current && <Badge tone="ok">This device</Badge>}
                </div>
                <div className="text-xs text-slate-400">{s.ip_address || '—'} · active {fmt(s.last_activity)}</div>
              </div>
              {!s.is_current && <Button size="sm" variant="ghost" onClick={() => revoke(s.id)}>Revoke</Button>}
            </div>
          ))}
          {!loading && !sessions.length && <p className="text-sm text-slate-400">No active sessions.</p>}
        </PanelBody>
      </Panel>

      <Panel>
        <PanelHead><h3 className="flex items-center gap-2 font-bold"><History size={18} /> Login History</h3></PanelHead>
        <PanelBody>
          {loading ? <div className="skeleton h-20 w-full" /> : (
            <div className="space-y-2">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <ShieldCheck size={14} className={h.status === 'success' ? 'text-success' : 'text-danger'} />
                    {fmt(h.created_at)}
                  </span>
                  <span className="text-slate-400">{h.ip_address || '—'} · {h.status}{h.reason ? ` (${h.reason})` : ''}</span>
                </div>
              ))}
              {!history.length && <p className="text-sm text-slate-400">No history yet.</p>}
            </div>
          )}
        </PanelBody>
      </Panel>
    </div>
  );
}
