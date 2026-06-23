import apiClient from './apiClient';

export const authService = {
  login: (payload) => apiClient.post('/auth/login', payload).then((r) => r.data.data),
  register: (payload) => apiClient.post('/auth/register', payload).then((r) => r.data.data),
  me: () => apiClient.get('/auth/me').then((r) => r.data.data),
  updateProfile: (payload) => apiClient.put('/auth/me', payload).then((r) => r.data.data),
  logout: () => apiClient.post('/auth/logout'),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }).then((r) => r.data.data),
  // Session management
  sessions: () => apiClient.get('/auth/sessions').then((r) => r.data.data),
  revokeSession: (id) => apiClient.delete(`/auth/sessions/${id}`).then((r) => r.data.data),
  revokeAllSessions: () => apiClient.delete('/auth/sessions').then((r) => r.data.data),
  loginHistory: () => apiClient.get('/auth/login-history').then((r) => r.data.data),
};

export const masterService = {
  countries: () => apiClient.get('/masters/countries').then((r) => r.data.data),
  states: (countryId) => apiClient.get('/masters/states', { params: { countryId } }).then((r) => r.data.data),
  districts: (stateId) => apiClient.get('/masters/districts', { params: { stateId } }).then((r) => r.data.data),
  cities: (districtId) => apiClient.get('/masters/cities', { params: { districtId } }).then((r) => r.data.data),
  streams: () => apiClient.get('/masters/streams').then((r) => r.data.data),
  colleges: (districtId) => apiClient.get('/masters/colleges', { params: { districtId } }).then((r) => r.data.data),
};

export const taskService = {
  listMine: () => apiClient.get('/tasks').then((r) => r.data.data),
  submit: (id, payload) => apiClient.post(`/tasks/${id}/submit`, payload).then((r) => r.data.data),
  mySubmission: (id) => apiClient.get(`/tasks/${id}/my-submission`).then((r) => r.data.data),
  create: (payload) => apiClient.post('/tasks', payload).then((r) => r.data.data),
  pending: () => apiClient.get('/tasks/submissions/pending').then((r) => r.data.data),
  review: (submissionId, payload) => apiClient.patch(`/tasks/submissions/${submissionId}/review`, payload).then((r) => r.data.data),
  assign: (id, payload) => apiClient.post(`/tasks/${id}/assign`, payload).then((r) => r.data.data),
  unassign: (id, payload) => apiClient.delete(`/tasks/${id}/assign`, { data: payload }).then((r) => r.data.data),
  assignees: (id) => apiClient.get(`/tasks/${id}/assignees`).then((r) => r.data.data),
};

export const uploadService = {
  // Multipart upload; lets the browser set the multipart boundary.
  file: (file) => {
    const fd = new FormData();
    fd.append('file', file);
    return apiClient.post('/uploads', fd, { headers: { 'Content-Type': undefined } }).then((r) => r.data.data);
  },
};

export const eventService = {
  list: (type) => apiClient.get('/events', { params: type ? { type } : {} }).then((r) => r.data.data),
  detail: (slug) => apiClient.get(`/events/${slug}`).then((r) => r.data.data),
  register: (slug) => apiClient.post(`/events/${slug}/register`).then((r) => r.data.data),
};

export const studentService = {
  dashboard: () => apiClient.get('/student/dashboard').then((r) => r.data.data),
};

export const leaderboardService = {
  state: () => apiClient.get('/leaderboard/state').then((r) => r.data.data),
  district: (id) => apiClient.get(`/leaderboard/district/${id}`).then((r) => r.data.data),
  college: (id) => apiClient.get(`/leaderboard/college/${id}`).then((r) => r.data.data),
};
