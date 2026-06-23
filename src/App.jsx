import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import { ADMIN_ROLES, ROLES } from './constants';

import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Leaderboard from './pages/Leaderboard';
import Dashboard from './pages/Dashboard';
import PortalEvents from './pages/PortalEvents';
import PortalLeaderboard from './pages/PortalLeaderboard';
import Tasks from './pages/Tasks';
import Learn from './pages/Learn';
import Profile from './pages/Profile';
import SecurityPage from './pages/SecurityPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminSettings from './pages/admin/AdminSettings';
import ReviewQueue from './pages/admin/ReviewQueue';
import {
  AmbassadorsTable, CollegesTable, TasksTable, EventsTable,
  CoursesTable, InternshipsTable, CertificatesTable, ApplicationsTable,
  StatesTable, DistrictsTable, CitiesTable,
} from './pages/admin/AdminTables';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      {/* Public marketing site (nav + footer) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:slug" element={<EventDetail />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Route>

      {/* Standalone full-screen auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/apply" element={<Navigate to="/register" replace />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Student portal — fully isolated under /dashboard/*; sidebar never leaves the portal */}
      <Route
        element={
          <ProtectedRoute roles={[ROLES.AMBASSADOR]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/tasks" element={<Tasks />} />
        <Route path="/dashboard/events" element={<PortalEvents />} />
        <Route path="/dashboard/events/:slug" element={<EventDetail />} />
        <Route path="/dashboard/leaderboard" element={<PortalLeaderboard />} />
        <Route path="/dashboard/learn" element={<Learn />} />
        <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/dashboard/security" element={<SecurityPage />} />
      </Route>

      {/* Back-compat redirects: old flat student paths → portal */}
      <Route path="/tasks" element={<Navigate to="/dashboard/tasks" replace />} />
      <Route path="/learn" element={<Navigate to="/dashboard/learn" replace />} />
      <Route path="/profile" element={<Navigate to="/dashboard/profile" replace />} />
      <Route path="/security" element={<Navigate to="/dashboard/security" replace />} />

      {/* Admin console — outer guard limits to staff; inner guards isolate each role */}
      <Route
        element={
          <ProtectedRoute roles={ADMIN_ROLES}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Role dashboards (each isolated to its role) */}
        <Route path="/admin/dashboard" element={<ProtectedRoute roles={[ROLES.SUPER_ADMIN]}><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/state/dashboard" element={<ProtectedRoute roles={[ROLES.STATE_COORDINATOR]}><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/district/dashboard" element={<ProtectedRoute roles={[ROLES.DISTRICT_LEAD]}><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/college/dashboard" element={<ProtectedRoute roles={[ROLES.COLLEGE_COORDINATOR]}><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/trainer/dashboard" element={<ProtectedRoute roles={[ROLES.TRAINER]}><AdminAnalytics /></ProtectedRoute>} />
        {/* Modules (shared across staff; backend enforces per-permission data access) */}
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/ambassadors" element={<AmbassadorsTable />} />
        <Route path="/admin/colleges" element={<CollegesTable />} />
        <Route path="/admin/states" element={<StatesTable />} />
        <Route path="/admin/districts" element={<DistrictsTable />} />
        <Route path="/admin/cities" element={<CitiesTable />} />
        <Route path="/admin/applications" element={<ApplicationsTable />} />
        <Route path="/admin/tasks" element={<TasksTable />} />
        <Route path="/admin/events" element={<EventsTable />} />
        <Route path="/admin/lms" element={<CoursesTable />} />
        <Route path="/admin/internships" element={<InternshipsTable />} />
        <Route path="/admin/certificates" element={<CertificatesTable />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/admin/review" element={<ReviewQueue />} />
        <Route path="/admin/security" element={<SecurityPage />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
