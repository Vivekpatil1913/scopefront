import { GraduationCap, Sparkles } from 'lucide-react';
import { Panel, PanelBody } from '../components/ui/Card';

const tracks = ['AI / ML', 'Data Science', 'Full Stack', 'Cloud', 'Cyber Security', 'Leadership', 'Career Development', 'Communication'];

/** Learning hub (student). Course player + quizzes are the next LMS iteration. */
export default function Learn() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-extrabold">Learning Hub</h1>
        <span className="rounded-full bg-primary-100 px-2.5 py-1 text-xs font-semibold text-primary-700">Beta</span>
      </div>

      <Panel>
        <PanelBody className="p-8 text-center">
          <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-primary-100 text-primary-600">
            <GraduationCap size={28} />
          </div>
          <h2 className="text-lg font-bold">Premium courses are on the way</h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
            Free workshops, recorded sessions, quizzes and completion certificates across these tracks:
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {tracks.map((t) => (
              <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600">
                <Sparkles size={13} className="mr-1 inline text-primary-500" />{t}
              </span>
            ))}
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
