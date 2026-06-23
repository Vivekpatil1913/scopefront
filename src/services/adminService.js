import apiClient from './apiClient';

export const adminService = {
  stats: () => apiClient.get('/admin/stats').then((r) => r.data.data),
  // Returns { data, meta } for paginated tables.
  list: (entity, params) => apiClient.get(`/admin/${entity}`, { params }).then((r) => r.data),
  roles: () => apiClient.get('/admin/roles').then((r) => r.data.data),
  // CRUD
  getOne: (entity, id) => apiClient.get(`/admin/${entity}/${id}`).then((r) => r.data.data),
  create: (entity, body) => apiClient.post(`/admin/${entity}`, body).then((r) => r.data.data),
  update: (entity, id, body) => apiClient.put(`/admin/${entity}/${id}`, body).then((r) => r.data.data),
  setStatus: (entity, id, active) => apiClient.patch(`/admin/${entity}/${id}/status`, { active }).then((r) => r.data.data),
  remove: (entity, id) => apiClient.delete(`/admin/${entity}/${id}`).then((r) => r.data.data),
};
