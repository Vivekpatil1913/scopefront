import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { taskService } from '../services/authService';
import { useToast } from '../contexts/ToastContext';
import { Panel, PanelHead, PanelBody } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import TaskSubmitModal from '../components/TaskSubmitModal';
import SubmissionViewModal from '../components/SubmissionViewModal';

const tone = { approved: 'ok', pending: 'warn', rejected: 'bad', resubmit: 'info' };

export default function Tasks() {
  const notify = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalTask, setModalTask] = useState(null);
  const [viewSub, setViewSub] = useState(null);

  const load = () => { setLoading(true); taskService.listMine().then(setTasks).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const onSubmitted = () => { notify.success('Submission sent for review!'); load(); };
  const openView = (task) => { taskService.mySubmission(task.id).then(setViewSub).catch(() => {}); };

  if (!loading && !tasks.length) {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Tasks</h1>
          <p className="text-sm text-slate-500">Tasks assigned by your coordinator will appear here.</p>
        </div>
        <EmptyState emoji="📋" title="No tasks assigned yet" description="Your coordinator will assign tasks soon. Complete them to earn points and climb the leaderboard." />
      </div>
    );
  }

  return (
    <>
      <Panel>
        <PanelHead>
          <h1 className="text-lg font-bold">Active Tasks</h1>
          {!loading && <span className="text-sm text-slate-400">{tasks.length} available</span>}
        </PanelHead>
        <PanelBody>
          {loading ? (
            <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 w-full" />)}</div>
          ) : (
            <div className="space-y-3">
              {tasks.map((t) => {
                const submitted = !!t.submission_status;
                const canResubmit = t.submission_status === 'resubmit';
                return (
                  <div key={t.id} className="flex flex-col gap-3 rounded-md border border-slate-200 p-4 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <div className="font-semibold text-slate-800">{t.title}</div>
                      <div className="text-sm text-slate-500">{t.description}</div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {t.category && <Badge tone="muted" className="capitalize">{t.category}</Badge>}
                        <span className="points-pill">+{t.points}</span>
                        {t.submission_status && <Badge tone={tone[t.submission_status]} className="capitalize">{t.submission_status}</Badge>}
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      {submitted && (
                        <Button size="sm" variant="ghost" onClick={() => openView(t)}><Eye size={15} /> View</Button>
                      )}
                      {(!submitted || canResubmit) && (
                        <Button size="sm" onClick={() => setModalTask(t)}>{canResubmit ? 'Resubmit' : 'Submit'}</Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </PanelBody>
      </Panel>

      <TaskSubmitModal task={modalTask} open={!!modalTask} onClose={() => setModalTask(null)} onSubmitted={onSubmitted} />
      <SubmissionViewModal submission={viewSub} open={!!viewSub} onClose={() => setViewSub(null)} />
    </>
  );
}
