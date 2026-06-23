import SecuritySettings from '../components/SecuritySettings';

/** Shared Security & Sessions screen (used by student app and admin console). */
export default function SecurityPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">Security &amp; Sessions</h1>
        <p className="text-sm text-slate-500 dark:text-ink-mid">
          Manage your active devices, review login history, and sign out everywhere.
        </p>
      </div>
      <SecuritySettings />
    </div>
  );
}
