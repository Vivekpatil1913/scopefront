import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Award, Link2, Linkedin, Pencil, X, Loader2 } from 'lucide-react';
import { authService } from '../services/authService';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Panel, PanelBody } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Field } from '../components/ui/Field';
import LocationSelect from '../components/ui/LocationSelect';

const Info = ({ label, value, href }) => (
  <div>
    <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</div>
    {href && value ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-600 hover:underline">{value}</a>
    ) : (
      <div className="font-semibold text-slate-800">{value || '—'}</div>
    )}
  </div>
);

export default function Profile() {
  const { refresh } = useAuth();
  const notify = useToast();
  const [p, setP] = useState(null);
  const [edit, setEdit] = useState(false);

  const load = () => authService.me().then(setP).catch(() => {});
  useEffect(() => { load(); }, []);

  if (!p) return <Panel><PanelBody>Loading profile…</PanelBody></Panel>;

  return (
    <>
      <Panel>
        <PanelBody className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-grad-brand text-3xl font-bold text-white">{p.name?.[0]}</span>
              <div>
                <h1 className="text-2xl font-extrabold">{p.name}</h1>
                <p className="capitalize text-slate-500">{p.role_display || p.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="brand"><Star size={13} /> {p.total_points ?? 0} points</Badge>
                  <Badge tone="warn"><Award size={13} /> {p.reward_level || 'Bronze'}</Badge>
                  <Badge tone="info"><Link2 size={13} /> {p.referral_code}</Badge>
                </div>
              </div>
            </div>
            <Button size="sm" variant="ghost" onClick={() => setEdit(true)}><Pencil size={15} /> Edit Profile</Button>
          </div>

          {p.bio && <p className="mt-4 rounded-md bg-slate-50 p-3 text-sm text-slate-600">{p.bio}</p>}

          <hr className="my-6 border-slate-200" />
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-3">
            <Info label="Email" value={p.email} />
            <Info label="Mobile" value={p.mobile} />
            <Info label="LinkedIn" value={p.linkedin_url ? 'View profile' : null} href={p.linkedin_url} />
            <Info label="College" value={p.college} />
            <Info label="State" value={p.state} />
            <Info label="District" value={p.district} />
            <Info label="City" value={p.city} />
            <Info label="Stream" value={p.stream} />
            <Info label="Study Year" value={p.study_year} />
            <Info label="Ambassador Level" value={p.ambassador_level} />
            <Info label="Reward Level" value={p.reward_level} />
            <Info label="Status" value={p.status} />
          </div>
        </PanelBody>
      </Panel>

      <EditProfileModal open={edit} profile={p} onClose={() => setEdit(false)}
        onSaved={(updated) => { setP(updated); refresh(); notify.success('Profile updated'); }} />
    </>
  );
}

function EditProfileModal({ open, profile, onClose, onSaved }) {
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const [loc, setLoc] = useState({ stateId: '', districtId: '', cityId: '', collegeId: '' });

  useEffect(() => {
    if (!open) return;
    setForm({
      name: profile.name || '', mobile: profile.mobile || '',
      studyYear: profile.study_year || '', linkedinUrl: profile.linkedin_url || '', bio: profile.bio || '',
    });
    setLoc({
      stateId: profile.state_id || '', districtId: profile.district_id || '',
      cityId: profile.city_id || '', collegeId: profile.college_id || '',
    });
    setError('');
  }, [open, profile]);

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const save = async () => {
    setError('');
    if (!form.name?.trim()) { setError('Name is required'); return; }
    if (form.mobile && !/^[0-9]{10}$/.test(form.mobile)) { setError('Mobile must be 10 digits'); return; }
    setBusy(true);
    try {
      const updated = await authService.updateProfile({
        ...form,
        districtId: loc.districtId || null,
        cityId: loc.cityId || null,
        collegeId: loc.collegeId || null,
      });
      onSaved(updated);
      onClose();
    } catch (e) { setError(e.response?.data?.message || 'Update failed'); }
    finally { setBusy(false); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
            transition={{ ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-e3">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Edit Profile</h3>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
            </div>
            {error && <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
            <div className="grid gap-4">
              <Field label="Full Name" required value={form.name} onChange={(e) => set('name', e.target.value)} />
              <Field label="Mobile" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="10-digit number" />
              <Field label="Study Year" value={form.studyYear} onChange={(e) => set('studyYear', e.target.value)} placeholder="e.g. TE / BE / MBA-I" />
              <Field label="LinkedIn URL" icon={Linkedin} value={form.linkedinUrl} onChange={(e) => set('linkedinUrl', e.target.value)} placeholder="https://linkedin.com/in/you" />

              <LocationSelect value={loc} onChange={(p) => setLoc((l) => ({ ...l, ...p }))} includeCity includeCollege />

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Bio</label>
                <textarea rows={3} value={form.bio} onChange={(e) => set('bio', e.target.value)} maxLength={500}
                  placeholder="A short intro about yourself…"
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={save} disabled={busy} className="flex items-center gap-2 rounded-lg bg-grad-brand px-5 py-2 text-sm font-semibold text-white shadow-brand disabled:opacity-50">
                {busy && <Loader2 size={15} className="animate-spin" />} Save Changes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
