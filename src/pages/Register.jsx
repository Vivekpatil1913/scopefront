import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Phone, AlertCircle, CheckCircle2, ArrowRight, PartyPopper } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { masterService } from '../services/authService';
import Button from '../components/ui/Button';
import { Field, SelectField } from '../components/ui/Field';
import LocationSelect from '../components/ui/LocationSelect';

const schema = yup.object({
  name: yup.string().min(2).required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  mobile: yup.string().matches(/^[0-9]{10}$/, 'Mobile must be 10 digits').required('Mobile is required'),
  password: yup.string().min(8, 'Min 8 chars')
    .matches(/[A-Z]/, 'One uppercase').matches(/[a-z]/, 'One lowercase').matches(/[0-9]/, 'One number')
    .required('Password is required'),
  streamId: yup.number().typeError('Select a stream').required('Stream is required'),
  studyYear: yup.string().nullable(),
});

const perks = ['Internship priority & career mentorship', 'Free premium AI & tech workshops', 'Recognition, certificates & rewards', 'A statewide leadership network'];

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const [streams, setStreams] = useState([]);
  const [success, setSuccess] = useState(false);
  const [loc, setLoc] = useState({ stateId: '', districtId: '', cityId: '', collegeId: '' });
  const [locErrors, setLocErrors] = useState({});

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => { masterService.streams().then(setStreams).catch(() => {}); }, []);

  const onSubmit = async (values) => {
    setServerError('');
    // Location validation (state + district required; city optional)
    const le = {};
    if (!loc.stateId) le.stateId = 'State is required';
    if (!loc.districtId) le.districtId = 'District is required';
    setLocErrors(le);
    if (Object.keys(le).length) return;
    try {
      await registerUser({
        ...values,
        stateId: loc.stateId || null,
        districtId: loc.districtId || null,
        cityId: loc.cityId || null,
        collegeId: loc.collegeId || null,
      });
      setSuccess(true);
    } catch (err) { setServerError(err.response?.data?.message || 'Registration failed'); }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-grad-aurora p-12 text-white lg:flex">
        <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-40" />
        <Link to="/" className="relative">
          <img src="/sumago-logo.png" alt="Sumago Center of Practical Excellence" className="h-12 object-contain" />
        </Link>
        <div className="relative">
          <h2 className="text-4xl font-extrabold leading-tight text-white">Become the face of innovation.</h2>
          <ul className="mt-6 grid gap-3 text-white/85">
            {perks.map((p) => <li key={p} className="flex items-center gap-2"><CheckCircle2 size={18} className="text-accent-300" /> {p}</li>)}
          </ul>
        </div>
        <p className="relative text-sm text-white/70">Limited seats · Getting selected is prestigious.</p>
      </aside>

      <div className="grid place-items-center bg-slate-50 p-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: [0.16, 1, 0.3, 1] }}
          className="my-6 w-full max-w-xl rounded-lg border border-slate-200 bg-white p-8 shadow-e1">
          <h1 className="text-2xl font-extrabold">Apply as a Sumago Ambassador</h1>
          <p className="mt-1 text-sm text-slate-500">Create your account to get started.</p>

          {serverError && (
            <div className="mt-4 flex items-center gap-2 rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700"><AlertCircle size={16} /> {serverError}</div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" icon={User} required error={errors.name?.message} {...register('name')} />
              <Field label="Mobile" icon={Phone} required error={errors.mobile?.message} {...register('mobile')} />
              <Field label="Email" icon={Mail} required error={errors.email?.message} {...register('email')} />
              <Field label="Password" icon={Lock} type="password" required error={errors.password?.message} {...register('password')} />
            </div>

            {/* Cascading location: Country → State → District → City (+ College) */}
            <LocationSelect value={loc} onChange={(p) => setLoc((l) => ({ ...l, ...p }))}
              errors={locErrors} required={{ stateId: true, districtId: true }} includeCity includeCollege />

            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField label="Stream" required error={errors.streamId?.message} {...register('streamId')}>
                <option value="">Select stream</option>
                {streams.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </SelectField>
              <Field label="Study Year" placeholder="e.g. TE" {...register('studyYear')} />
            </div>

            <Button type="submit" loading={isSubmitting} className="mt-2 w-full">Apply Now</Button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already a member? <Link to="/login" className="font-semibold text-primary-600">Login</Link>
          </p>
        </motion.div>
      </div>

      {/* Success modal */}
      <AnimatePresence>
        {success && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm" />
            <div className="fixed inset-0 z-50 grid place-items-center p-4">
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-e3">
                <div className="relative mx-auto mb-5 grid h-20 w-20 place-items-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 14 }}
                    className="absolute inset-0 rounded-full bg-emerald-100" />
                  <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.25, type: 'spring', stiffness: 220, damping: 12 }}>
                    <CheckCircle2 size={48} className="relative text-emerald-500" strokeWidth={2.4} />
                  </motion.span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-slate-900">Applied Successfully <PartyPopper className="inline text-amber-500" size={22} /></h2>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                  Welcome to the SCOPE Ambassador Program! Your account is ready — please log in to continue.
                </p>
                <button onClick={() => navigate('/login', { replace: true })}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-brand"
                  style={{ backgroundImage: 'linear-gradient(135deg,#2f49c0,#1a2a73)' }}>
                  Login <ArrowRight size={17} />
                </button>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
