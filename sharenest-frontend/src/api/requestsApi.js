import api from './axiosInstance';
export const createBorrowRequest = (itemId, data) => api.post(`/requests/items/${itemId}/borrow`, data);
export const getMyRequests       = ()              => api.get('/requests/my');
export const getIncomingRequests = ()              => api.get('/requests/incoming');
export const approveRequest      = (id)            => api.post(`/requests/${id}/approve`);
export const rejectRequest       = (id)            => api.post(`/requests/${id}/reject`);
export const returnItem          = (id)            => api.post(`/requests/${id}/return`);
export const cancelRequest       = (id)            => api.post(`/requests/${id}/cancel`);
