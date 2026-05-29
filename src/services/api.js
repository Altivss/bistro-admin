import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
  changePassword: (oldPassword, newPassword) => api.post('/auth/change-password', { oldPassword, newPassword }),
};

export const feedbackService = {
  getAll: (filters) => api.get('/feedback', { params: filters }),
  getById: (id) => api.get(`/feedback/${id}`),
  delete: (id) => api.delete(`/feedback/${id}`),
  archive: (id) => api.patch(`/feedback/${id}/archive`),
  updateStatus: (id, status) => api.patch(`/feedback/${id}/status`, { status }),
  addResponse: (id, data) => api.post(`/feedback/${id}/response`, data),
  updateResponse: (id, data) => api.patch(`/feedback/${id}/response`, data),
};

export const ratingService = {
  getAll: (filters) => api.get('/ratings', { params: filters }),
  getAverageRating: () => api.get('/ratings/average'),
  getByCategory: (category) => api.get(`/ratings/category/${category}`),
};

export const userService = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  resetPassword: (id) => api.post(`/users/${id}/reset-password`),
  toggleStatus: (id) => api.patch(`/users/${id}/toggle-status`),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const reportService = {
  getMonthlyAnalytics: (year) => api.get(`/reports/monthly-analytics/${year}`),
  getYearlyAnalytics: () => api.get('/reports/yearly-analytics'),
  exportPDF: (reportType) => api.get(`/reports/export/pdf`, { params: { type: reportType }, responseType: 'blob' }),
  exportExcel: (reportType) => api.get(`/reports/export/excel`, { params: { type: reportType }, responseType: 'blob' }),
  getCommonComplaints: () => api.get('/reports/common-complaints'),
  getHighestRatedService: () => api.get('/reports/highest-rated-service'),
  getLowestRatedDepartment: () => api.get('/reports/lowest-rated-department'),
  getCustomerSatisfactionScore: () => api.get('/reports/satisfaction-score'),
};

export const auditLogService = {
  getAll: (filters) => api.get('/audit-logs', { params: filters }),
};

export const settingsService = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data),
  uploadLogo: (file) => {
    const formData = new FormData();
    formData.append('logo', file);
    return api.post('/settings/upload-logo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
};

export const notificationService = {
  getAll: () => api.get('/notifications'),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  delete: (id) => api.delete(`/notifications/${id}`),
};

export const qrCodeService = {
  generate: (data) => api.post('/qr-codes/generate', data),
  getAll: () => api.get('/qr-codes'),
  delete: (id) => api.delete(`/qr-codes/${id}`),
};

export const fileService = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  delete: (id) => api.delete(`/files/${id}`),
};

export default api;
