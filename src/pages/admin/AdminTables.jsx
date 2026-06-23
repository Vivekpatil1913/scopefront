import { useEffect, useState } from 'react';
import { UserPlus } from 'lucide-react';
import DataTable, { StatusPill } from '../../components/admin/DataTable';
import AssignTaskModal from '../../components/admin/AssignTaskModal';
import { masterService } from '../../services/authService';

const fmtDate = (v) => (v ? new Date(v).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—');
const points = (v) => <span className="rounded-full bg-amber-100 px-2 py-0.5 font-bold text-amber-700">{v ?? 0}</span>;
const num = (v) => <span className="tabular text-slate-700">{v ?? 0}</span>;

const P = {
  user: { create: 'user.create', update: 'user.update', remove: 'user.delete' },
  task: { create: 'task.create', update: 'task.create', remove: 'task.create' },
  event: { create: 'event.create', update: 'event.create', remove: 'event.approve' },
  lms: { create: 'lms.manage', update: 'lms.manage', remove: 'lms.manage' },
  intern: { create: 'internship.manage', update: 'internship.manage', remove: 'internship.manage' },
  app: { create: 'application.review', update: 'application.review', remove: 'application.review' },
  cert: { create: 'certificate.issue', update: 'certificate.issue', remove: 'certificate.issue' },
};

export function AmbassadorsTable() {
  return <DataTable entity="ambassadors" title="Ambassadors" subtitle="All student ambassadors across Maharashtra"
    searchPlaceholder="Search name, email, college…"
    crud={{
      perms: P.user, singular: 'Ambassador', isActive: (r) => r.status === 'active',
      labelOf: (r) => r.name,
      fields: [
        { name: 'name', label: 'Full Name', type: 'text', required: true },
        { name: 'email', label: 'Email', type: 'text', required: true },
        { name: 'mobile', label: 'Mobile', type: 'text' },
        { name: 'password', label: 'Password (new accounts only)', type: 'password', help: 'Defaults to Sumago@123 if blank' },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'suspended', 'inactive'] },
      ],
    }}
    columns={[
      { key: 'name', label: 'Name', render: (r) => <div><div className="font-semibold text-slate-900">{r.name}</div><div className="text-xs text-slate-400">{r.email}</div></div> },
      { key: 'college', label: 'College' },
      { key: 'district', label: 'District' },
      { key: 'level', label: 'Tier', render: (r) => r.level || '—' },
      { key: 'total_points', label: 'Points', align: 'right', render: (r) => points(r.total_points) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

export function CollegesTable() {
  const [districts, setDistricts] = useState([]);
  useEffect(() => {
    masterService.states().then((s) => s[0] && masterService.districts(s[0].id)).then((d) => setDistricts(d || [])).catch(() => {});
  }, []);
  return <DataTable entity="colleges" title="Colleges" subtitle="Partner & participating institutions"
    searchPlaceholder="Search college or district…"
    crud={{
      perms: P.user, singular: 'College', isActive: (r) => r.status === 'active', labelOf: (r) => r.name,
      fields: [
        { name: 'name', label: 'College Name', type: 'text', required: true, full: true },
        { name: 'district_id', label: 'District', type: 'select', required: true, options: districts.map((d) => ({ value: d.id, label: d.name })) },
        { name: 'category', label: 'Category', type: 'select', required: true, options: ['engineering', 'polytechnic', 'mba', 'mca', 'bca', 'bsc', 'diploma', 'other'] },
        { name: 'email', label: 'Email', type: 'text' },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'address', label: 'Address', type: 'textarea' },
        { name: 'is_partner', label: 'Partner', type: 'checkbox', help: 'Formal partner college' },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive', 'pending'] },
      ],
    }}
    columns={[
      { key: 'name', label: 'College', className: 'font-semibold text-slate-900' },
      { key: 'district', label: 'District' },
      { key: 'category', label: 'Category', render: (r) => <span className="capitalize">{r.category}</span> },
      { key: 'ambassadors', label: 'Ambassadors', align: 'right', render: (r) => num(r.ambassadors) },
      { key: 'is_partner', label: 'Partner', render: (r) => (r.is_partner ? '✅' : '—') },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

export function TasksTable() {
  const [assignTask, setAssignTask] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  return (
   <>
   <DataTable entity="tasks" title="Tasks" subtitle="Campaign & engagement tasks"
    searchPlaceholder="Search task…"
    refreshKey={refreshKey}
    extraActions={[{ icon: UserPlus, title: 'Assign to ambassadors', perm: 'task.create', onClick: (row) => setAssignTask(row) }]}
    crud={{
      perms: P.task, singular: 'Task', isActive: (r) => r.status === 'active', labelOf: (r) => r.title,
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, full: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'category', label: 'Category', type: 'text', placeholder: 'social, event, referral…' },
        { name: 'points', label: 'Points', type: 'number' },
        { name: 'scope', label: 'Scope', type: 'select', options: ['global', 'state', 'district', 'college', 'individual'] },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'draft', 'closed', 'archived'] },
      ],
    }}
    columns={[
      { key: 'title', label: 'Task', className: 'font-semibold text-slate-900' },
      { key: 'category', label: 'Category', render: (r) => <span className="capitalize">{r.category || '—'}</span> },
      { key: 'scope', label: 'Scope', render: (r) => <span className="capitalize">{r.scope}</span> },
      { key: 'points', label: 'Points', align: 'right', render: (r) => points(r.points) },
      { key: 'assignees', label: 'Assigned', align: 'right', render: (r) => (
        Number(r.assignees) > 0
          ? <span className="rounded-full bg-primary-50 px-2 py-0.5 font-bold text-primary-700">{r.assignees}</span>
          : <span className="text-slate-400">—</span>
      ) },
      { key: 'submissions', label: 'Submissions', align: 'right', render: (r) => num(r.submissions) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />
   <AssignTaskModal open={!!assignTask} task={assignTask} onClose={() => setAssignTask(null)} onDone={() => setRefreshKey((k) => k + 1)} />
   </>
  );
}

export function EventsTable() {
  return <DataTable entity="events" title="Events" subtitle="Webinars, bootcamps, hackathons & more"
    searchPlaceholder="Search event…"
    crud={{
      perms: P.event, singular: 'Event', isActive: (r) => r.status === 'published', labelOf: (r) => r.title,
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, full: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'type', label: 'Type', type: 'select', options: ['webinar', 'bootcamp', 'conference', 'hackathon', 'workshop', 'leadership', 'other'] },
        { name: 'mode', label: 'Mode', type: 'select', options: ['online', 'offline', 'hybrid'] },
        { name: 'venue', label: 'Venue', type: 'text' },
        { name: 'meeting_url', label: 'Meeting URL', type: 'text', full: true },
        { name: 'start_at', label: 'Start', type: 'datetime', required: true },
        { name: 'end_at', label: 'End', type: 'datetime' },
        { name: 'capacity', label: 'Capacity', type: 'number' },
        { name: 'points', label: 'Participation Points', type: 'number' },
        { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published', 'ongoing', 'completed', 'cancelled'] },
      ],
    }}
    columns={[
      { key: 'title', label: 'Event', className: 'font-semibold text-slate-900' },
      { key: 'type', label: 'Type', render: (r) => <span className="capitalize">{r.type}</span> },
      { key: 'mode', label: 'Mode', render: (r) => <span className="capitalize">{r.mode}</span> },
      { key: 'start_at', label: 'Date', render: (r) => fmtDate(r.start_at) },
      { key: 'registered', label: 'Registered', align: 'right', render: (r) => num(`${r.registered}/${r.capacity ?? '∞'}`) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

export function CoursesTable() {
  return <DataTable entity="courses" title="LMS — Courses" subtitle="Learning tracks & content"
    searchPlaceholder="Search course…"
    crud={{
      perms: P.lms, singular: 'Course', isActive: (r) => !!r.is_published, labelOf: (r) => r.title,
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true, full: true },
        { name: 'track', label: 'Track', type: 'text', placeholder: 'AI/ML, Full Stack…' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'level', label: 'Level', type: 'select', options: ['beginner', 'intermediate', 'advanced'] },
        { name: 'is_published', label: 'Published', type: 'checkbox', help: 'Visible to students' },
      ],
    }}
    columns={[
      { key: 'title', label: 'Course', className: 'font-semibold text-slate-900' },
      { key: 'track', label: 'Track' },
      { key: 'level', label: 'Level', render: (r) => <span className="capitalize">{r.level}</span> },
      { key: 'modules', label: 'Modules', align: 'right', render: (r) => num(r.modules) },
      { key: 'enrollments', label: 'Enrolled', align: 'right', render: (r) => num(r.enrollments) },
      { key: 'is_published', label: 'Status', render: (r) => <StatusPill value={r.is_published ? 'published' : 'draft'} /> },
    ]} />;
}

export function InternshipsTable() {
  return <DataTable entity="internships" title="Internships" subtitle="Opportunities for ambassadors"
    searchPlaceholder="Search title or company…"
    crud={{
      perms: P.intern, singular: 'Internship', isActive: (r) => r.status === 'open', labelOf: (r) => r.title,
      fields: [
        { name: 'title', label: 'Role Title', type: 'text', required: true, full: true },
        { name: 'company', label: 'Company', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'mode', label: 'Mode', type: 'select', options: ['remote', 'onsite', 'hybrid'] },
        { name: 'stipend', label: 'Stipend', type: 'text' },
        { name: 'duration', label: 'Duration', type: 'text' },
        { name: 'skills_required', label: 'Skills', type: 'text' },
        { name: 'apply_by', label: 'Apply By', type: 'date' },
        { name: 'is_priority', label: 'Priority', type: 'checkbox', help: 'Ambassador priority access' },
        { name: 'status', label: 'Status', type: 'select', options: ['open', 'closed', 'draft'] },
      ],
    }}
    columns={[
      { key: 'title', label: 'Role', render: (r) => <div><div className="font-semibold text-slate-900">{r.title}</div><div className="text-xs text-slate-400">{r.company}</div></div> },
      { key: 'location', label: 'Location' },
      { key: 'mode', label: 'Mode', render: (r) => <span className="capitalize">{r.mode}</span> },
      { key: 'stipend', label: 'Stipend' },
      { key: 'applicants', label: 'Applicants', align: 'right', render: (r) => num(r.applicants) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

export function CertificatesTable() {
  return <DataTable entity="certificates" title="Certificates" subtitle="Issued & verifiable credentials"
    searchPlaceholder="Search holder, title, number…"
    crud={{
      perms: P.cert, singular: 'Certificate', labelOf: (r) => r.certificate_no,
      fields: [
        { name: 'certificate_no', label: 'Certificate No', type: 'text', required: true },
        { name: 'user_id', label: 'Holder User ID', type: 'number', required: true, help: 'ID of the ambassador' },
        { name: 'title', label: 'Title', type: 'text', required: true, full: true },
        { name: 'type', label: 'Type', type: 'select', options: ['ambassador', 'event', 'course', 'achievement'] },
      ],
    }}
    columns={[
      { key: 'certificate_no', label: 'Certificate No', className: 'font-mono text-xs text-slate-700' },
      { key: 'holder', label: 'Holder', className: 'font-semibold text-slate-900' },
      { key: 'title', label: 'Title' },
      { key: 'type', label: 'Type', render: (r) => <span className="capitalize">{r.type}</span> },
      { key: 'issued_at', label: 'Issued', render: (r) => fmtDate(r.issued_at) },
    ]} />;
}

export function ApplicationsTable() {
  return <DataTable entity="applications" title="Ambassador Applications" subtitle="Recruitment pipeline"
    searchPlaceholder="Search applicant…"
    crud={{
      perms: P.app, singular: 'Application', noCreate: true, isActive: (r) => r.status === 'selected', labelOf: (r) => r.applicant,
      fields: [
        { name: 'status', label: 'Status', type: 'select', required: true, options: ['submitted', 'under_review', 'shortlisted', 'interview', 'selected', 'rejected', 'onboarded'] },
        { name: 'score', label: 'Score', type: 'number' },
        { name: 'review_notes', label: 'Review Notes', type: 'textarea' },
      ],
    }}
    columns={[
      { key: 'applicant', label: 'Applicant', render: (r) => <div><div className="font-semibold text-slate-900">{r.applicant}</div><div className="text-xs text-slate-400">{r.email}</div></div> },
      { key: 'college', label: 'College' },
      { key: 'district', label: 'District' },
      { key: 'score', label: 'Score', align: 'right', render: (r) => r.score ?? '—' },
      { key: 'created_at', label: 'Applied', render: (r) => fmtDate(r.created_at) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

// ===== Location masters: State → District → City (Country is system-level: India) =====
const opt = (rows) => rows.map((r) => ({ value: r.id, label: r.name }));

export function StatesTable() {
  return <DataTable entity="states" title="State Master" subtitle="States under India (system country)"
    searchPlaceholder="Search state…"
    crud={{
      perms: P.user, singular: 'State', isActive: (r) => r.status === 'active', labelOf: (r) => r.name,
      fields: [
        { name: 'name', label: 'State Name', type: 'text', required: true, full: true },
        { name: 'code', label: 'State Code', type: 'text', placeholder: 'e.g. MH' },
        { name: 'country_id', label: 'Country', type: 'select', required: true, optionsFrom: () => masterService.countries().then(opt) },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] },
      ],
    }}
    columns={[
      { key: 'name', label: 'State', className: 'font-semibold text-slate-900' },
      { key: 'code', label: 'Code', render: (r) => r.code || '—' },
      { key: 'country', label: 'Country' },
      { key: 'districts', label: 'Districts', align: 'right', render: (r) => num(r.districts) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

export function DistrictsTable() {
  return <DataTable entity="districts" title="District Master" subtitle="Districts under each State"
    searchPlaceholder="Search district…"
    crud={{
      perms: P.user, singular: 'District', isActive: (r) => r.status === 'active', labelOf: (r) => r.name,
      fields: [
        { name: 'name', label: 'District Name', type: 'text', required: true, full: true },
        { name: 'state_id', label: 'State', type: 'select', required: true, optionsFrom: () => masterService.states().then(opt) },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] },
      ],
    }}
    columns={[
      { key: 'name', label: 'District', className: 'font-semibold text-slate-900' },
      { key: 'state', label: 'State' },
      { key: 'cities', label: 'Cities', align: 'right', render: (r) => num(r.cities) },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}

export function CitiesTable() {
  return <DataTable entity="cities" title="City Master" subtitle="Cities under each District"
    searchPlaceholder="Search city…"
    crud={{
      perms: P.user, singular: 'City', isActive: (r) => r.status === 'active', labelOf: (r) => r.name,
      fields: [
        { name: 'name', label: 'City Name', type: 'text', required: true, full: true },
        { name: 'district_id', label: 'District', type: 'select', required: true, optionsFrom: () => masterService.districts().then(opt) },
        { name: 'pincode', label: 'Pincode', type: 'text', placeholder: 'e.g. 411001' },
        { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] },
      ],
    }}
    columns={[
      { key: 'name', label: 'City', className: 'font-semibold text-slate-900' },
      { key: 'district', label: 'District' },
      { key: 'state', label: 'State' },
      { key: 'pincode', label: 'Pincode', render: (r) => r.pincode || '—' },
      { key: 'status', label: 'Status', render: (r) => <StatusPill value={r.status} /> },
    ]} />;
}
