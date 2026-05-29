import React, { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Input, Badge, Button, Modal, TextArea } from '../components/Common';
import useDataStore from '../store/dataStore';
import { formatDateTime } from '../utils/formatDate';

const Responses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editText, setEditText] = useState('');

  const { feedback, updateResponse, fetchFeedback } = useDataStore();

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const feedbackWithResponses = useMemo(() => {
    return feedback
      .filter(f => f.response)
      .filter(f =>
        f.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [feedback, searchTerm]);

  const handleEditResponse = (item) => {
    setSelectedResponse(item);
    setEditText(item.response.message);
    setIsModalOpen(true);
  };

  const handleUpdateResponse = () => {
    if (selectedResponse && editText) {
      updateResponse(selectedResponse.id, editText, selectedResponse.response.internalNotes);
      setIsModalOpen(false);
      alert('Response updated successfully!');
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Response Management</h1>
          <p className="text-gray-600 mt-1">Manage and track customer responses</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-blue-50">
            <p className="text-gray-600 text-sm">Total Responses Sent</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{feedbackWithResponses.length}</p>
          </Card>
          <Card className="bg-green-50">
            <p className="text-gray-600 text-sm">Resolved Feedback</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {feedback.filter(f => f.status === 'Resolved').length}
            </p>
          </Card>
          <Card className="bg-orange-50">
            <p className="text-gray-600 text-sm">Awaiting Response</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              {feedback.filter(f => !f.response && f.status !== 'Resolved').length}
            </p>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <Input
            placeholder="Search by customer name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
        </Card>

        {/* Responses List */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">All Responses ({feedbackWithResponses.length})</h2>
          <div className="space-y-4">
            {feedbackWithResponses.map((item) => (
              <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">{item.customerName}</p>
                    <p className="text-sm text-gray-600">{item.email}</p>
                  </div>
                  <Badge variant="green">Responded</Badge>
                </div>

                <div className="bg-gray-50 p-3 rounded mb-3">
                  <p className="text-xs text-gray-600 font-medium mb-1">Customer Feedback:</p>
                  <p className="text-sm text-gray-700">{item.message}</p>
                </div>

                <div className="bg-blue-50 p-3 rounded mb-3 border-l-4 border-blue-600">
                  <p className="text-xs text-blue-700 font-medium mb-1">Your Response:</p>
                  <p className="text-sm text-blue-900">{item.response.message}</p>
                  <p className="text-xs text-blue-600 mt-2">
                    Sent on {formatDateTime(item.response.createdAt ?? item.response.created_at)}
                  </p>
                </div>

                {item.response.internalNotes && (
                  <div className="bg-yellow-50 p-3 rounded mb-3">
                    <p className="text-xs text-yellow-700 font-medium mb-1">Internal Notes:</p>
                    <p className="text-sm text-yellow-900">{item.response.internalNotes}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleEditResponse(item)}
                  >
                    Edit Response
                  </Button>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}

            {feedbackWithResponses.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No responses found
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit Response"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 font-medium mb-2">Customer Message:</p>
            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{selectedResponse?.message}</p>
          </div>

          <TextArea
            label="Response Message"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <div className="flex gap-3 pt-4 border-t">
            <Button onClick={handleUpdateResponse} className="flex-1">
              Update Response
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

export default Responses;
