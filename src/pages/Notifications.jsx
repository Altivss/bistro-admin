import React, { useState } from 'react';
import { Bell, Trash2, Mail } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Badge, Button } from '../components/Common';
import useDataStore from '../store/dataStore';

const Notifications = () => {
  const { auditLogs } = useDataStore();

  const mockNotifications = [
    {
      id: 1,
      type: 'feedback',
      title: 'New Feedback Received',
      message: 'Customer John Doe submitted new feedback',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      read: false,
      icon: '📝'
    },
    {
      id: 2,
      type: 'feedback',
      title: 'Low Rating Alert',
      message: 'Feedback #45 received a 1-star rating',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      read: false,
      icon: '⭐'
    },
    {
      id: 3,
      type: 'system',
      title: 'System Update',
      message: 'System maintenance completed successfully',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true,
      icon: '⚙️'
    },
    {
      id: 4,
      type: 'feedback',
      title: 'Response Needed',
      message: 'Feedback #40 has been pending for 2 days',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: true,
      icon: '💬'
    },
  ];

  const [notifications, setNotifications] = useState(mockNotifications);

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getTypeColor = (type) => {
    switch (type) {
      case 'feedback': return 'blue';
      case 'alert': return 'red';
      case 'system': return 'green';
      default: return 'gray';
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">Stay updated with real-time notifications</p>
          </div>
          <Badge variant="blue">{unreadCount} Unread</Badge>
        </div>

        {/* Email Notification */}
        <Card className="bg-blue-50 border-l-4 border-blue-600">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="font-semibold text-blue-900">Email Notifications</p>
              <p className="text-sm text-blue-700 mt-1">
                You'll receive email notifications for new feedback and alerts
              </p>
            </div>
            <input type="checkbox" defaultChecked className="mt-1" />
          </div>
        </Card>

        {/* Notifications List */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Notifications</h2>
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`border rounded-lg p-4 flex items-start justify-between transition ${
                  notif.read ? 'bg-white' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex gap-4 flex-1">
                  <span className="text-2xl">{notif.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className={`font-semibold ${notif.read ? 'text-gray-600' : 'text-gray-900'}`}>
                        {notif.title}
                      </p>
                      {!notif.read && (
                        <span className="w-2 h-2 bg-primary-600 rounded-full" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{notif.message}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {notif.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Badge variant={getTypeColor(notif.type)}>
                    {notif.type.charAt(0).toUpperCase() + notif.type.slice(1)}
                  </Badge>
                  {!notif.read && (
                    <button
                      onClick={() => handleMarkAsRead(notif.id)}
                      className="px-3 py-1 text-sm bg-primary-600 text-white rounded hover:bg-primary-700"
                    >
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notif.id)}
                    className="p-1 text-gray-400 hover:text-red-600 rounded"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Notification Settings */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-6">Notification Settings</h2>
          <div className="space-y-4">
            {[
              { title: 'New Feedback', desc: 'Get notified when new feedback is submitted' },
              { title: 'Low Ratings', desc: 'Alert when feedback receives low ratings' },
              { title: 'Pending Responses', desc: 'Reminder for feedback awaiting response' },
              { title: 'System Updates', desc: 'Important system maintenance and updates' },
            ].map((setting) => (
              <div key={setting.title} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <p className="font-medium text-gray-900">{setting.title}</p>
                  <p className="text-sm text-gray-600">{setting.desc}</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Notifications;
