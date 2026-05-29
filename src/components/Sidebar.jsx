import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  LogOut,
  Home,
  FileText,
  Star,
  MessageSquare,
  Users,
  Tag,
  BarChart3,
  Bell,
  Lock,
  Settings,
  QrCode,
  LayoutGrid,
} from 'lucide-react';

import useAuthStore from '../store/authStore';
import Logo from '../assets/logo.jpg';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  const { logout, user } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: FileText, label: 'Feedback', path: '/admin/feedback' },
    { icon: Star, label: 'Ratings', path: '/admin/ratings' },
    { icon: MessageSquare, label: 'Responses', path: '/admin/responses' },
    { icon: Users, label: 'Users', path: '/admin/users' },
    { icon: Tag, label: 'Categories', path: '/admin/categories' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
    { icon: Bell, label: 'Notifications', path: '/admin/notifications' },
    { icon: Lock, label: 'Audit Logs', path: '/admin/audit-logs' },
    { icon: QrCode, label: 'QR Management', path: '/admin/qr-codes' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary-600 text-white rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-gray-900 text-white transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-0 lg:w-64'
        } overflow-hidden lg:relative`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <img
              src={Logo}
              alt="Admin Logo"
              className="w-10 h-10 object-contain rounded"
            />

            <LayoutGrid className="w-6 h-6 text-primary-500" />

            <h1 className="text-xl font-bold">Admin Panel</h1>
          </div>

          {/* User Profile */}
          <div className="mb-6 pb-4 border-b border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'A'}
              </div>

              <div className="text-sm">
                <p className="font-semibold">
                  {user?.name || 'Admin User'}
                </p>

                <p className="text-gray-400 text-xs">
                  {user?.role || 'Staff Moderator'}
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <item.icon size={20} />

                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="pt-6">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium transition-colors"
            >
              <LogOut size={20} />

              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;