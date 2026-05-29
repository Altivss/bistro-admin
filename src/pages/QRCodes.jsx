import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Plus, Download, Trash2, Copy } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button, Input, Select, Modal, Alert } from '../components/Common';

const QRManagement = () => {
  const [qrCodes, setQrCodes] = useState([
    {
      id: 1,
      name: 'Main Branch',
      branch: 'Main',
      url: 'https://feedback.com/qr/main',
      createdAt: '2024-12-01',
    },
    {
      id: 2,
      name: 'Downtown Store',
      branch: 'Downtown',
      url: 'https://feedback.com/qr/downtown',
      createdAt: '2024-12-02',
    },
    {
      id: 3,
      name: 'Airport Kiosk',
      branch: 'Airport',
      url: 'https://feedback.com/qr/airport',
      createdAt: '2024-12-03',
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    branch: '',
  });

  const [copied, setCopied] = useState(false);

  const branches = [...new Set(qrCodes.map((q) => q.branch))];

  const handleGenerateQR = () => {
    if (!formData.name.trim() || !formData.branch.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const branchSlug = formData.branch
      .toLowerCase()
      .replace(/\s+/g, '-');

    const newQR = {
      id: Date.now(),
      name: formData.name,
      branch: formData.branch,
      url: `https://feedback.com/qr/${branchSlug}`,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setQrCodes([...qrCodes, newQR]);

    setFormData({
      name: '',
      branch: '',
    });

    setIsModalOpen(false);

    alert('QR Code generated successfully!');
  };

  const handleDeleteQR = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this QR code?'
    );

    if (confirmDelete) {
      setQrCodes(qrCodes.filter((q) => q.id !== id));
    }
  };

  const handleCopyURL = async (url) => {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const handleDownloadQR = (id, name) => {
    const element = document.getElementById(`qr-${id}`);

    if (!element) return;

    const canvas = element.querySelector('canvas');

    if (!canvas) return;

    const link = document.createElement('a');

    link.href = canvas.toDataURL('image/png');
    link.download = `${name.replace(/\s+/g, '-')}-qr.png`;

    link.click();
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              QR Code Management
            </h1>

            <p className="text-gray-600 mt-1">
              Generate and manage feedback QR codes for different locations
            </p>
          </div>

          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            Generate QR Code
          </Button>
        </div>

        {/* Alert */}
        {copied && (
          <Alert
            type="success"
            message="URL copied to clipboard!"
            onClose={() => setCopied(false)}
          />
        )}

        {/* Info Card */}
        <Card className="bg-blue-50 border-l-4 border-blue-600">
          <p className="font-semibold text-blue-900">
            How It Works
          </p>

          <p className="text-sm text-blue-700 mt-2">
            Generate unique QR codes for each location or service.
            Customers can scan these codes to submit feedback instantly.
            Each QR code directs users to a dedicated feedback form.
          </p>
        </Card>

        {/* QR Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qrCodes.map((qr) => (
            <Card
              key={qr.id}
              className="flex flex-col items-center"
            >
              {/* QR */}
              <div
                id={`qr-${qr.id}`}
                className="p-4 bg-white border-2 border-gray-200 rounded-lg mb-4"
              >
                <QRCodeCanvas
                  value={qr.url}
                  size={180}
                  level="H"
                  includeMargin={true}
                />
              </div>

              {/* Details */}
              <div className="w-full text-center mb-4">
                <p className="font-bold text-gray-900">
                  {qr.name}
                </p>

                <p className="text-sm text-gray-600">
                  Branch: {qr.branch}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  Created: {qr.createdAt}
                </p>
              </div>

              {/* URL */}
              <div className="w-full mb-4 p-3 bg-gray-50 rounded text-center">
                <p className="text-xs text-gray-600 truncate">
                  {qr.url}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 w-full">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => handleCopyURL(qr.url)}
                  className="flex-1"
                >
                  <Copy size={16} />
                </Button>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    handleDownloadQR(qr.id, qr.name)
                  }
                  className="flex-1"
                >
                  <Download size={16} />
                </Button>

                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDeleteQR(qr.id)}
                  className="flex-1"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Usage Guide */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Usage Guide
          </h2>

          <ol className="space-y-3 list-decimal list-inside text-sm text-gray-700">
            <li>Generate a QR code for each location or service.</li>
            <li>Print the QR code and place it at the location.</li>
            <li>Customers scan the QR code using their mobile device.</li>
            <li>The feedback form opens automatically.</li>
            <li>Customers submit feedback instantly.</li>
          </ol>
        </Card>

        {/* Statistics */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            QR Code Statistics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded">
              <p className="text-3xl font-bold text-blue-600">
                {qrCodes.length}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Total QR Codes
              </p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded">
              <p className="text-3xl font-bold text-green-600">
                {branches.length}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Active Branches
              </p>
            </div>

            <div className="text-center p-4 bg-orange-50 rounded">
              <p className="text-3xl font-bold text-orange-600">
                340
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Scans This Month
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Generate New QR Code"
      >
        <div className="space-y-4">
          <Input
            label="QR Code Name"
            placeholder="Enter QR code name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <Select
            label="Branch / Location"
            value={formData.branch}
            onChange={(e) =>
              setFormData({
                ...formData,
                branch: e.target.value,
              })
            }
            options={[
              { value: '', label: 'Select Branch' },
              { value: 'Main', label: 'Main Branch' },
              { value: 'Downtown', label: 'Downtown Store' },
              { value: 'Airport', label: 'Airport Kiosk' },
              { value: 'Online', label: 'Online Portal' },
            ]}
          />

          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={handleGenerateQR}
              className="flex-1"
            >
              Generate QR Code
            </Button>

            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default QRManagement;