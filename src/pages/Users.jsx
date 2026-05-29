import React, { useState } from 'react';
import { Plus, Edit2, Trash2, RotateCcw, Lock, Search } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button, Input, Modal, Badge, Select } from '../components/Common';
import useDataStore from '../store/dataStore';

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Admin' });

  const { users, addUser, updateUser, deleteUser, toggleUserStatus } = useDataStore();

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, role: user.role });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', role: 'Admin' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (editingUser) {
      updateUser(editingUser.id, formData);
      alert('User updated successfully!');
    } else {
      addUser(formData);
      alert('User created successfully!');
    }
    setIsModalOpen(false);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
            <p className="text-gray-600 mt-1">Manage admin users and their roles</p>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus size={20} />
            Add User
          </Button>
        </div>

        {/* Search */}
        <Card>
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
        </Card>

        {/* Users Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Name</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Email</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Role</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Joined</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <Badge variant={user.role === 'Super Admin' ? 'blue' : 'gray'}>
                        {user.role}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={user.status === 'Active' ? 'green' : 'red'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.joinedAt}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenModal(user)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => toggleUserStatus(user.id)}
                          className="p-1 text-gray-600 hover:bg-gray-200 rounded"
                          title={user.status === 'Active' ? 'Disable' : 'Enable'}
                        >
                          <Lock size={18} />
                        </button>
                        <button
                          onClick={() => alert('Reset password sent to ' + user.email)}
                          className="p-1 text-orange-600 hover:bg-orange-50 rounded"
                          title="Reset Password"
                        >
                          <RotateCcw size={18} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Are you sure?')) {
                              deleteUser(user.id);
                            }
                          }}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingUser ? 'Edit User' : 'Add New User'}
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Select
            label="Role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            options={[
              { value: 'Manager', label: 'Manager' },
              { value: 'Admin', label: 'Admin' },
              { value: 'Staff Moderator', label: 'Staff Moderator' },
            ]}
          />
          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={handleSubmit} className="flex-1">
              {editingUser ? 'Update' : 'Create'} User
            </Button>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default Users;
