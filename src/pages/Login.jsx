import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Trophy, Award, Briefcase,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import BrandPanel from '../components/auth/BrandPanel';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

const FEATURES = [
  { icon: Trophy, text: 'Earn points & climb live leaderboards' },
  { icon: Award, text: 'Tasks, events & free certifications' },
  { icon: Briefcase, text: 'Internships & career opportunities' },
];

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-[15px] text-slate-900 ' +
  'placeholder:text-slate-400 transition focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [human, setHuman] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (values) => {
    setServerError('');
    if (!human) { setServerError('Please confirm you are not a robot'); return; }
    try {
      const { redirectPath } = await login(values);
      navigate(location.state?.from?.pathname || redirectPath, { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-4 sm:p-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: [0.16, 1, 0.3, 1] }}
        className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-e3 lg:grid-cols-2">
        <BrandPanel
          title="Welcome to Sumago Ambassadors"
          subtitle="The official student leadership & employability platform for Sumago — trusted by colleges across Maharashtra."
          features={FEATURES}
        />

        {/* Form side */}
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <h1 className="font-display text-3xl font-extrabold text-slate-900">Sign in</h1>

          {serverError && <div className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</div>}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label>
              <div className="relative">
                <Mail size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className={inputCls} placeholder="you@example.com" {...register('email')} />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Password</label>
              <div className="relative">
                <Lock size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPw ? 'text' : 'password'} className={`${inputCls} pr-11`} placeholder="Enter your password" {...register('password')} />
                <button type="button" tabIndex={-1} onClick={() => setShowPw((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            {/* reCAPTCHA-style placeholder (visual; wire Google reCAPTCHA with a site key for production) */}
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
                <input type="checkbox" checked={human} onChange={(e) => setHuman(e.target.checked)}
                  className="h-6 w-6 rounded border-slate-300 accent-primary-600" />
                I'm not a robot
              </label>
              <div className="text-right text-[10px] leading-tight text-slate-400">
                <ShieldCheck size={20} className="ml-auto text-slate-400" />
                reCAPTCHA
              </div>
            </div>

            <button type="submit" disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-grad-brand py-3.5 text-[15px] font-semibold text-white shadow-brand transition hover:brightness-110 disabled:opacity-60">
              {isSubmitting ? 'Signing in…' : <>Sign in <ArrowRight size={18} /></>}
            </button>
          </form>

          <Link to="/register" className="mt-5 text-center text-sm font-semibold text-primary-600 hover:underline">
            New here? Apply as Ambassador
          </Link>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-600">
              <ShieldCheck size={14} /> Secured by Sumago
            </div>
            <p className="mt-2 text-center text-xs text-slate-400">Demo: admin@sumago.com / Sumago@123</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
