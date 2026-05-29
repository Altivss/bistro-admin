import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Trash2, Archive, MessageSquare, Download } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button, Input, Select, Modal, Table, Badge, TextArea } from '../components/Common';
import useDataStore from '../store/dataStore';
import { formatDate, formatDateTime } from '../utils/formatDate';

const Feedback = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterRating, setFilterRating] = useState('');
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [internalNotes, setInternalNotes] = useState('');

  const { feedback, deleteFeedback, updateFeedbackStatus, archiveFeedback, addResponse, categories, fetchFeedback, fetchCategories } = useDataStore();

  useEffect(() => {
    // Store functions come from zustand; call once on mount.
    fetchFeedback();
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredFeedback = useMemo(() => {
    return feedback.filter(f => {
      if (f.archived) return false;
      if (searchTerm && !f.message.toLowerCase().includes(searchTerm.toLowerCase()) && !f.customerName.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (filterStatus && f.status !== filterStatus) return false;
      // Handle category as object or string
      if (filterCategory) {
        const categoryName = typeof f.category === 'object' ? f.category.name : f.category;
        if (categoryName !== filterCategory) return false;
      }
      if (filterRating) {
        const rating = Number(filterRating);
        if (Number.isFinite(rating) && f.rating !== rating) return false;
        // If parsing fails, don't filter out anything.
      }
      return true;
    });
  }, [feedback, searchTerm, filterStatus, filterCategory, filterRating]);

  const handleViewFeedback = (item) => {
    setSelectedFeedback(item);
    setIsViewModalOpen(true);
  };

  const handleDeleteFeedback = (id) => {
    if (confirm('Are you sure you want to delete this feedback?')) {
      deleteFeedback(id);
    }
  };

  const handleArchiveFeedback = (id) => {
    archiveFeedback(id);
  };

  const handleStatusChange = (id, status) => {
    updateFeedbackStatus(id, status);
  };

  const handleSubmitResponse = () => {
    if (selectedFeedback && responseText) {
      addResponse(selectedFeedback.id, responseText, internalNotes);
      setResponseText('');
      setInternalNotes('');
      setIsResponseModalOpen(false);
      setSelectedFeedback(null);
      alert('Response sent successfully!');
    }
  };

  const columns = [
    {
      key: 'customerName',
      label: 'Customer',
      render: (value, row) => (
        <div>
          <p className="font-medium text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{row.email}</p>
        </div>
      )
    },
    {
      key: 'message',
      label: 'Message',
      render: (value) => <p className="text-gray-600 truncate max-w-xs">{value}</p>
    },
    {
      key: 'rating',
      label: 'Rating',
      render: (value) => (
        <span className="inline-flex items-center gap-1 text-yellow-500">
          {'⭐'.repeat(value)} {value}/5
        </span>
      )
    },
    {
      key: 'category',
      label: 'Category',
      render: (value) => {
        // Handle both object and string/id formats
        const categoryName = typeof value === 'object' ? value.name : value;
        return <Badge variant="blue">{categoryName}</Badge>;
      }
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const statusColors = {
          'Pending': 'yellow',
          'Reviewed': 'blue',
          'In Progress': 'purple',
          'Resolved': 'green',
          'Rejected': 'red'
        };
        return <Badge variant={statusColors[value] || 'gray'}>{value}</Badge>;
      }
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (value) => formatDate(value)
    }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Feedback Management</h1>
          <p className="text-gray-600 mt-1">View, manage, and respond to customer feedback</p>
        </div>

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Input
              placeholder="Search by customer name or message..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={Search}
            />
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              options={[
                { value: '', label: 'All Statuses' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Reviewed', label: 'Reviewed' },
                { value: 'In Progress', label: 'In Progress' },
                { value: 'Resolved', label: 'Resolved' },
                { value: 'Rejected', label: 'Rejected' },
              ]}
            />
            <Select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              options={[
                { value: '', label: 'All Categories' },
                ...categories.map(cat => ({ value: cat.name, label: cat.name }))
              ]}
            />
            <Select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              options={[
                { value: '', label: 'All Ratings' },
                { value: '5', label: '5 Stars' },
                { value: '4', label: '4 Stars' },
                { value: '3', label: '3 Stars' },
                { value: '2', label: '2 Stars' },
                { value: '1', label: '1 Star' },
              ]}
            />
            <Button variant="secondary" size="md" className="w-full">
              <Filter size={18} />
              Apply Filters
            </Button>
          </div>
        </Card>

        {/* Feedback Table */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">All Feedback ({filteredFeedback.length})</h2>
              <Button variant="secondary" size="sm">
                <Download size={18} />
                Export
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Customer</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Message</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Rating</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Category</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Date</th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFeedback.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-3">
                        <div>
                          <p className="font-medium text-gray-900">{item.customerName}</p>
                          <p className="text-sm text-gray-500">{item.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-gray-600 truncate max-w-xs">{item.message}</td>
                      <td className="px-6 py-3">
                        <span className="text-yellow-500">{'⭐'.repeat(item.rating)} {item.rating}/5</span>
                      </td>
                      <td className="px-6 py-3">
                        <Badge variant="blue">{typeof item.category === 'object' ? item.category.name : item.category}</Badge>
                      </td>
                      <td className="px-6 py-3">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className="px-3 py-1 border border-gray-300 rounded text-sm"
                        >
                          <option>Pending</option>
                          <option>Reviewed</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                          <option>Rejected</option>
                        </select>
                      </td>
                      <td className="px-6 py-3 text-gray-500 text-xs">
                        {formatDateTime(item.createdAt ?? item.created_at)}
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewFeedback(item)}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            title="View & Reply"
                          >
                            <MessageSquare size={18} />
                          </button>
                          <button
                            onClick={() => handleArchiveFeedback(item.id)}
                            className="p-1 text-gray-600 hover:bg-gray-200 rounded"
                            title="Archive"
                          >
                            <Archive size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteFeedback(item.id)}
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
          </div>
        </Card>
      </div>

      {/* View Feedback Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="View Feedback Details"
        size="lg"
      >
        {selectedFeedback && (
          <div className="space-y-6">
            {/* Customer Info */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Customer Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Name</p>
                  <p className="font-medium">{selectedFeedback.customerName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="font-medium">{selectedFeedback.email}</p>
                </div>
                <div>
                  <p className="text-gray-600">Rating</p>
                  <p className="font-medium">{'⭐'.repeat(selectedFeedback.rating)} {selectedFeedback.rating}/5</p>
                </div>
                <div>
                  <p className="text-gray-600">Category</p>
                  <p className="font-medium">{typeof selectedFeedback.category === 'object' ? selectedFeedback.category.name : selectedFeedback.category}</p>
                </div>
              </div>
            </div>

            {/* Feedback Message */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Feedback Message</h3>
              <p className="text-gray-700 bg-gray-50 p-4 rounded">{selectedFeedback.message}</p>
            </div>

            {/* Attachments */}
            {selectedFeedback.attachments?.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Attachments</h3>
                <div className="space-y-2">
                  {selectedFeedback.attachments.map((attachment, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm text-gray-700">{attachment}</span>
                      <Button variant="secondary" size="sm">Download</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Existing Response */}
            {selectedFeedback.response && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Response Already Sent</h3>
                <div className="bg-green-50 border border-green-200 p-4 rounded">
                  <p className="text-sm text-gray-700">{selectedFeedback.response.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Sent on {formatDateTime(selectedFeedback.response.createdAt ?? selectedFeedback.response.created_at)}
                  </p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              {!selectedFeedback.response && (
                <Button onClick={() => { setIsViewModalOpen(false); setIsResponseModalOpen(true); }} className="flex-1">
                  Send Response
                </Button>
              )}
              <Button variant="secondary" onClick={() => setIsViewModalOpen(false)} className="flex-1">
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Response Modal */}
      <Modal
        isOpen={isResponseModalOpen}
        onClose={() => setIsResponseModalOpen(false)}
        title="Send Response to Customer"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <p className="font-medium text-gray-900 mb-2">Customer: {selectedFeedback?.customerName}</p>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">{selectedFeedback?.message}</p>
          </div>

          <TextArea
            label="Response Message"
            placeholder="Type your response to the customer..."
            value={responseText}
            onChange={(e) => setResponseText(e.target.value)}
          />

          <TextArea
            label="Internal Notes (Not visible to customer)"
            placeholder="Add any internal notes or follow-up actions..."
            value={internalNotes}
            onChange={(e) => setInternalNotes(e.target.value)}
          />

          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={handleSubmitResponse} className="flex-1">
              Send Response
            </Button>
            <Button variant="secondary" onClick={() => setIsResponseModalOpen(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default Feedback;
