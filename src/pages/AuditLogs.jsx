import React, { useState, useMemo } from 'react';
import { Filter, Download, Eye } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button, Badge, Select, Modal } from '../components/Common';
import useDataStore from '../store/dataStore';

const AuditLogs = () => {
  const [filterAdmin, setFilterAdmin] = useState('');
  const [filterAction, setFilterAction] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { auditLogs } = useDataStore();

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      if (filterAdmin && log.admin !== filterAdmin) return false;
      if (filterAction && log.action !== filterAction) return false;
      return true;
    });
  }, [auditLogs, filterAdmin, filterAction]);

  const actions = [...new Set(auditLogs.map(log => log.action))];
  const admins = [...new Set(auditLogs.map(log => log.admin))];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'red';
      case 'Medium': return 'yellow';
      case 'Low': return 'blue';
      default: return 'gray';
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
            <p className="text-gray-600 mt-1">Track all admin activities and system changes</p>
          </div>
          <Button variant="secondary">
            <Download size={20} />
            Export
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-blue-50">
            <p className="text-gray-600 text-sm">Total Actions</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{auditLogs.length}</p>
          </Card>
          <Card className="bg-red-50">
            <p className="text-gray-600 text-sm">High Severity</p>
            <p className="text-3xl font-bold text-red-600 mt-2">
              {auditLogs.filter(l => l.severity === 'High').length}
            </p>
          </Card>
          <Card className="bg-green-50">
            <p className="text-gray-600 text-sm">Active Admins</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{admins.length}</p>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              value={filterAdmin}
              onChange={(e) => setFilterAdmin(e.target.value)}
              options={[
                { value: '', label: 'All Admins' },
                ...admins.map(admin => ({ value: admin, label: admin }))
              ]}
            />
            <Select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              options={[
                { value: '', label: 'All Actions' },
                ...actions.map(action => ({ value: action, label: action }))
              ]}
            />
            <Button className="w-full" variant="secondary">
              <Filter size={18} />
              Apply Filters
            </Button>
          </div>
        </Card>

        {/* Logs Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Admin</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Action</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Target</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Timestamp</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Severity</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{log.admin}</td>
                    <td className="px-6 py-4 text-gray-600">{log.action}</td>
                    <td className="px-6 py-4 text-gray-600">{log.target}</td>
                    <td className="px-6 py-4 text-gray-600 text-xs">{log.timestamp}</td>
                    <td className="px-6 py-4">
                      <Badge variant={getSeverityColor(log.severity)}>
                        {log.severity}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedLog(log);
                          setIsModalOpen(true);
                        }}
                        className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Audit Log Details"
      >
        {selectedLog && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Admin</p>
                <p className="font-medium text-gray-900">{selectedLog.admin}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Action</p>
                <p className="font-medium text-gray-900">{selectedLog.action}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Target</p>
                <p className="font-medium text-gray-900">{selectedLog.target}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Severity</p>
                <Badge variant={getSeverityColor(selectedLog.severity)}>
                  {selectedLog.severity}
                </Badge>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-600">Timestamp</p>
                <p className="font-medium text-gray-900">{selectedLog.timestamp}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
};

export default AuditLogs;
