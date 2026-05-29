import { create } from 'zustand';
import { authService } from '../services/api';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  role: null,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login(email, password);
      const { token, user } = response.data;
      
      localStorage.setItem('admin_user', JSON.stringify(user));
      localStorage.setItem('admin_token', token);
      
      set({
        user,
        isAuthenticated: true,
        role: user.role,
        isLoading: false
      });
      
      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      set({ 
        error: errorMessage,
        isLoading: false 
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('admin_user');
      localStorage.removeItem('admin_token');
      set({
        user: null,
        isAuthenticated: false,
        role: null,
        isLoading: false
      });
    }
  },

  initializeAuth: () => {
    const storedUser = localStorage.getItem('admin_user');
    const token = localStorage.getItem('admin_token');
    if (storedUser && token) {
      set({
        user: JSON.parse(storedUser),
        isAuthenticated: true,
        role: JSON.parse(storedUser).role
      });
    }
  },

  changePassword: async (oldPassword, newPassword) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.changePassword(oldPassword, newPassword);
      set({ isLoading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      set({ 
        error: errorMessage,
        isLoading: false 
      });
      throw error;
    }
  },

  forgotPassword: async (email) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.forgotPassword(email);
      set({ isLoading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      set({ 
        error: errorMessage,
        isLoading: false 
      });
      throw error;
    }
  },

  resetPassword: async (token, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.resetPassword(token, password);
      set({ isLoading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      set({ 
        error: errorMessage,
        isLoading: false 
      });
      throw error;
    }
  },
}));

export default useAuthStore;
