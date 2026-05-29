import React, { useState } from 'react';
import { Save, Upload } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button, Input, Select, Alert } from '../components/Common';
import useDataStore from '../store/dataStore';

const Settings = () => {
  const { settings, updateSettings } = useDataStore();
  const [formData, setFormData] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({ ...formData, logo: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Configure your system settings</p>
        </div>

        {saved && (
          <Alert type="success" message="Settings saved successfully!" onClose={() => setSaved(false)} />
        )}

        {/* General Settings */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-6">General Settings</h2>
          <div className="space-y-4">
            <Input
              label="System Name"
              value={formData?.systemName || ''}
              onChange={(e) => setFormData({ ...formData, systemName: e.target.value })}
            />
            <Input
              label="Admin Email"
              type="email"
              value={formData?.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Select
              label="Rating Scale"
              value={formData?.ratingScale || ''}
              onChange={(e) => setFormData({ ...formData, ratingScale: e.target.value })}
              options={[
                { value: '3', label: '3 Stars' },
                { value: '5', label: '5 Stars' },
                { value: '10', label: '10 Points' },
              ]}
            />
          </div>
        </Card>

        {/* Logo Settings */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-6">Logo Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Logo</label>
              <img src={formData?.logo || ''} alt="Logo" className="h-20 object-contain" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload New Logo</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary-600">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="logoInput"
                />
                <label htmlFor="logoInput" className="cursor-pointer flex flex-col items-center gap-2">
                  <Upload size={24} className="text-gray-400" />
                  <span className="text-sm text-gray-600">Click to upload or drag and drop</span>
                </label>
              </div>
            </div>
          </div>
        </Card>

        {/* Email Configuration */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-6">Email Configuration</h2>
          <div className="bg-blue-50 p-4 rounded-lg mb-4 text-sm text-blue-700">
            Email notifications are currently configured. Responses will be sent to customers automatically.
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input type="checkbox" id="emailNotifications" defaultChecked className="rounded" />
              <label htmlFor="emailNotifications" className="text-gray-700">
                Send email notifications for new feedback
              </label>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="responseNotifications" defaultChecked className="rounded" />
              <label htmlFor="responseNotifications" className="text-gray-700">
                Notify customers when responses are sent
              </label>
            </div>
          </div>
        </Card>

        {/* System Status */}
        <Card>
         <h2 className="text-lg font-bold text-gray-900 mb-6">System Status</h2>

<div className="space-y-4">
  <div className="flex items-center justify-between">
    <div>
      <p className="font-medium text-gray-900">Maintenance Mode</p>
      <p className="text-sm text-gray-600">
        Disable this to allow customers to submit feedback
      </p>
    </div>

    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={formData?.maintenanceMode || false}
        onChange={(e) =>
          setFormData({
            ...formData,
            maintenanceMode: e.target.checked,
          })
        }
        className="rounded"
      />

      <span
        className={
          formData?.maintenanceMode
            ? 'text-red-600 font-medium'
            : 'text-green-600 font-medium'
        }
      >
        {formData?.maintenanceMode ? 'ON' : 'OFF'}
      </span>
    </label>
  </div>
</div>
        </Card>

        {/* Save Button */}
        <div className="flex gap-3">
          <Button onClick={handleSave} size="lg">
            <Save size={20} />
            Save Settings
          </Button>
        </div>
      </div>
    </MainLayout>
  );
};

export default Settings;
