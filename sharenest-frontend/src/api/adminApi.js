import api from './axiosInstance';
export const getAdminStats    = ()        => api.get('/admin/stats');
export const getAdminUsers    = ()        => api.get('/admin/users');
export const toggleUser       = (id)      => api.post(`/admin/users/${id}/toggle`);
export const getAdminItems    = ()        => api.get('/admin/items');
export const getPendingItems  = ()        => api.get('/admin/resources/pending');
export const approveResource  = (id)      => api.post(`/admin/resources/${id}/approve`);
export const rejectResource   = (id)      => api.post(`/admin/resources/${id}/reject`);
export const getAdminRequests = ()        => api.get('/admin/requests');
