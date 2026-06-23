import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../utils/cn';

const baseInput =
  'w-full rounded-sm border bg-slate-50/60 px-3.5 py-2.5 text-slate-900 transition ' +
  'placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15 ' +
  'dark:bg-ink-elevated dark:text-ink-hi dark:placeholder:text-ink-lo dark:focus:bg-ink-base';

/** Red asterisk shown after the label for mandatory fields. */
const RequiredMark = ({ show }) => (show ? <span className="text-red-500"> *</span> : null);

/** Text input field with label, optional leading icon, required mark, password
 *  show/hide toggle, helper & error states. */
export const Field = forwardRef(function Field(
  { label, icon: Icon, error, helper, className, type = 'text', required, ...props },
  ref
) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <div className={className}>
      {label && (
        <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-ink-mid">
          {label}<RequiredMark show={required} />
        </label>
      )}
      <div className="relative">
        {Icon && <Icon size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />}
        <input
          ref={ref}
          type={inputType}
          className={cn(
            baseInput,
            Icon && 'pl-10',
            isPassword && 'pr-10',
            error ? 'border-red-400 focus:ring-red-400/15' : 'border-slate-200 focus:border-primary-500 dark:border-ink-line'
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-ink-hi"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error ? <p className="mt-1 text-sm text-red-600">{error}</p>
        : helper ? <p className="mt-1 text-sm text-slate-400">{helper}</p> : null}
    </div>
  );
});

/** Select field, same visual language, with required mark. */
export const SelectField = forwardRef(function SelectField(
  { label, error, className, required, children, ...props },
  ref
) {
  return (
    <div className={className}>
      {label && (
        <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-ink-mid">
          {label}<RequiredMark show={required} />
        </label>
      )}
      <select
        ref={ref}
        className={cn(
          baseInput,
          error ? 'border-red-400 focus:ring-red-400/15' : 'border-slate-200 focus:border-primary-500 dark:border-ink-line'
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});
