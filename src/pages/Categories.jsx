import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button, Input, Modal, Badge, TextArea } from '../components/Common';
import useDataStore from '../store/dataStore';

const Categories = () => {
  const getTypeVariant = (type) => {
    if (type === 'service') return 'green';
    if (type === 'food') return 'orange';
    return 'gray';
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', type: 'other' });

  const { categories, addCategory, updateCategory, deleteCategory } = useDataStore();

  const filteredCategories = useMemo(() => {
    return categories.filter(cat =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [categories, searchTerm]);

  const handleOpenModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({ name: category.name, description: category.description, type: category.type || 'other' });
    } else {
      setEditingCategory(null);
      setFormData({ name: '', description: '', type: 'other' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Please enter a category name');
      return;
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, formData);
      alert('Category updated successfully!');
    } else {
      addCategory(formData);
      alert('Category created successfully!');
    }
    setIsModalOpen(false);
    setFormData({ name: '', description: '', type: 'other' });
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Category Management</h1>
            <p className="text-gray-600 mt-1">Manage feedback categories</p>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus size={20} />
            Add Category
          </Button>
        </div>

        {/* Search */}
        <Card>
          <Input
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
        </Card>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Card key={category.id} className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-600 mt-2">{category.description}</p>
                <div className="mt-4 flex gap-2">
                  <Badge variant="blue">
                    {category.count || 0} feedbacks
                  </Badge>
                  <Badge variant={getTypeVariant(category.type)}>
                    {category.type || 'other'}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 mt-6 pt-4 border-t">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleOpenModal(category)}
                  className="flex-1"
                >
                  <Edit2 size={16} />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    if (confirm('Are you sure?')) {
                      deleteCategory(category.id);
                    }
                  }}
                  className="flex-1"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-gray-500">No categories found</p>
          </Card>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Add New Category'}
      >
        <div className="space-y-4">
          <Input
            label="Category Name"
            placeholder="e.g., Food Quality"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <TextArea
            label="Description"
            placeholder="Describe this category..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <div>
            <label htmlFor="categoryType" className="block text-sm font-medium text-gray-700 mb-2">Category Type</label>
            <select
              id="categoryType"
              value={formData.type || 'other'}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="service">Service</option>
              <option value="food">Food</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={handleSubmit} className="flex-1">
              {editingCategory ? 'Update' : 'Create'} Category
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

export default Categories;
