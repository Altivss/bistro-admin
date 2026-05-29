import { create } from 'zustand';
import { feedbackService, userService, categoryService, auditLogService, notificationService } from '../services/api';

const useDataStore = create((set, get) => ({
  // Feedback state
  feedback: [],
  feedbackLoading: false,
  feedbackError: null,

  fetchFeedback: async (filters = {}) => {
    set({ feedbackLoading: true, feedbackError: null });
    try {
      const response = await feedbackService.getAll(filters);
      set({ 
        feedback: response.data.data || response.data,
        feedbackLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ 
        feedbackError: error.message,
        feedbackLoading: false 
      });
      throw error;
    }
  },

  updateFeedbackStatus: async (feedbackId, status) => {
    try {
      const response = await feedbackService.updateStatus(feedbackId, status);
      set((state) => ({
        feedback: state.feedback.map(f => f.id === feedbackId ? response.data : f)
      }));
      return response.data;
    } catch (error) {
      console.error('Error updating feedback status:', error);
      throw error;
    }
  },

  deleteFeedback: async (feedbackId) => {
    try {
      await feedbackService.delete(feedbackId);
      set((state) => ({
        feedback: state.feedback.filter(f => f.id !== feedbackId)
      }));
    } catch (error) {
      console.error('Error deleting feedback:', error);
      throw error;
    }
  },

  archiveFeedback: async (feedbackId) => {
    try {
      await feedbackService.archive(feedbackId);
      set((state) => ({
        feedback: state.feedback.map(f => f.id === feedbackId ? { ...f, archived: true } : f)
      }));
    } catch (error) {
      console.error('Error archiving feedback:', error);
      throw error;
    }
  },

  addResponse: async (feedbackId, response, internalNotes) => {
    try {
      const result = await feedbackService.addResponse(feedbackId, {
        message: response,
        internal_notes: internalNotes,
        type: 'Public'
      });
      set((state) => ({
        feedback: state.feedback.map(f => 
          f.id === feedbackId 
            ? { ...f, response: result.data, status: 'Resolved' } 
            : f
        )
      }));
      return result.data;
    } catch (error) {
      console.error('Error adding response:', error);
      throw error;
    }
  },

  // Users state
  users: [],
  usersLoading: false,
  usersError: null,

  fetchUsers: async () => {
    set({ usersLoading: true, usersError: null });
    try {
      const response = await userService.getAll();
      set({ 
        users: response.data.data || response.data,
        usersLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ 
        usersError: error.message,
        usersLoading: false 
      });
      throw error;
    }
  },

  addUser: async (user) => {
    try {
      const response = await userService.create(user);
      set((state) => ({
        users: [...state.users, response.data]
      }));
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  updateUser: async (userId, updates) => {
    try {
      const response = await userService.update(userId, updates);
      set((state) => ({
        users: state.users.map(u => u.id === userId ? response.data : u)
      }));
      return response.data;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  deleteUser: async (userId) => {
    try {
      await userService.delete(userId);
      set((state) => ({
        users: state.users.filter(u => u.id !== userId)
      }));
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  // Categories state
  categories: [],
  categoriesLoading: false,
  categoriesError: null,

  fetchCategories: async () => {
    set({ categoriesLoading: true, categoriesError: null });
    try {
      const response = await categoryService.getAll();
      set({ 
        categories: response.data,
        categoriesLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ 
        categoriesError: error.message,
        categoriesLoading: false 
      });
      throw error;
    }
  },

  addCategory: async (category) => {
    try {
      const response = await categoryService.create(category);
      set((state) => ({
        categories: [...state.categories, response.data]
      }));
      return response.data;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  },

  updateCategory: async (categoryId, updates) => {
    try {
      const response = await categoryService.update(categoryId, updates);
      set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? response.data : c)
      }));
      return response.data;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  },

  deleteCategory: async (categoryId) => {
    try {
      await categoryService.delete(categoryId);
      set((state) => ({
        categories: state.categories.filter(c => c.id !== categoryId)
      }));
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  },

  // Audit Logs state
  auditLogs: [],
  auditLogsLoading: false,
  auditLogsError: null,

  fetchAuditLogs: async (filters = {}) => {
    set({ auditLogsLoading: true, auditLogsError: null });
    try {
      const response = await auditLogService.getAll(filters);
      set({ 
        auditLogs: response.data.data || response.data,
        auditLogsLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ 
        auditLogsError: error.message,
        auditLogsLoading: false 
      });
      throw error;
    }
  },

  // Notifications state
  notifications: [],
  notificationsLoading: false,

  fetchNotifications: async () => {
    set({ notificationsLoading: true });
    try {
      const response = await notificationService.getAll();
      set({ 
        notifications: response.data.data || response.data,
        notificationsLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ notificationsLoading: false });
      throw error;
    }
  },

  clearNotification: async (notificationId) => {
    try {
      await notificationService.delete(notificationId);
      set((state) => ({
        notifications: state.notifications.filter(n => n.id !== notificationId)
      }));
    } catch (error) {
      console.error('Error clearing notification:', error);
      throw error;
    }
  },

  // Dashboard stats
  getDashboardStats: async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/dashboard/stats`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        }
      });
      return await response.json();
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {};
    }
  },

  getFeedbackTrend: async (days = 30) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/dashboard/feedback-trend?days=${days}`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('Error fetching feedback trend:', error);
      return [];
    }
  },

  getRatingsTrend: async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/dashboard/ratings-distribution`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('Error fetching ratings trend:', error);
      return [];
    }
  },

  getCategoryDistribution: async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}/dashboard/category-distribution`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('Error fetching category distribution:', error);
      return [];
    }
  },
}));

export default useDataStore;
