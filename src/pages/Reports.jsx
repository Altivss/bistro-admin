import React, { useEffect, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Button } from '../components/Common';
import useDataStore from '../store/dataStore';

const Reports = () => {
  const feedback = useDataStore((state) => state.feedback);
  const feedbackLoading = useDataStore((state) => state.feedbackLoading);
  const feedbackError = useDataStore((state) => state.feedbackError);
  const fetchFeedback = useDataStore((state) => state.fetchFeedback);

  useEffect(() => {
    // Ensure the page has data even on hard refresh / first load
    fetchFeedback().catch(() => {
      // error is stored in zustand; UI below will show it
    });
  }, [fetchFeedback]);


  const monthlyData = useMemo(() => {
    const data = {};
    feedback.forEach(f => {
      const month = new Date(f.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      data[month] = (data[month] || 0) + 1;
    });
    return Object.entries(data).map(([month, count]) => ({ month, count }));
  }, [feedback]);

  const ratingDistribution = useMemo(() => {
    const data = { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 };
    feedback.forEach((f) => {
      const r = Number(f?.rating);
      if (!Number.isFinite(r) || r < 1 || r > 5) return;
      data[String(r)]++;
    });
    return Object.entries(data).map(([rating, count]) => ({
      name: `${rating} Star${rating !== '1' ? 's' : ''}`,
      value: count,
      color:
        parseInt(rating) >= 4
          ? '#10b981'
          : parseInt(rating) === 3
            ? '#f59e0b'
            : '#ef4444'
    }));
  }, [feedback]);

  const categoryData = useMemo(() => {
    const data = {};
    feedback.forEach((f) => {
      // category may be an id, a string name, or an object with name
      const name = f?.category?.name ?? f?.category ?? 'Uncategorized';
      const key = typeof name === 'string' ? name : String(name);
      data[key] = (data[key] || 0) + 1;
    });
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [feedback]);

  const statusData = useMemo(() => {
    const data = { Pending: 0, Reviewed: 0, 'In Progress': 0, Resolved: 0, Rejected: 0 };
    feedback.forEach((f) => {
      const status = f?.status;
      if (status && status in data) data[status]++;
    });
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [feedback]);


  const highestRatedCategory = useMemo(() => {
    const categoryRatings = {};

    feedback.forEach((f) => {
      const categoryName = f?.category?.name ?? f?.category ?? 'Uncategorized';
      const key = typeof categoryName === 'string' ? categoryName : String(categoryName);
      const r = Number(f?.rating);

      if (!Number.isFinite(r) || r < 1 || r > 5) return;

      if (!categoryRatings[key]) {
        categoryRatings[key] = { sum: 0, count: 0 };
      }

      categoryRatings[key].sum += r;
      categoryRatings[key].count++;
    });

    let highest = { name: '', rating: 0 };
    Object.entries(categoryRatings).forEach(([name, data]) => {
      if (!data.count) return;
      const avg = data.sum / data.count;
      if (avg > highest.rating) {
        highest = { name, rating: avg.toFixed(1) };
      }
    });

    return highest;
  }, [feedback]);



  const satisfactionScore = useMemo(() => {
    if (feedback.length === 0) return 0;
    const avgRating = feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length;
    return ((avgRating / 5) * 100).toFixed(1);
  }, [feedback]);

  const handleExport = (type) => {
    // Client-side fallback export (CSV). True PDF/Excel would require backend support.
    const rows = [
      ['id', 'category', 'rating', 'status', 'createdAt', 'message'].join(','),
      ...feedback.map((f) => {
        const category = f?.category?.name ?? f?.category ?? '';
        const msg = f?.message ?? f?.feedback ?? '';
        const escapeCsv = (v) => {
          const s = String(v ?? '');
          // Escape double quotes and wrap if needed
          const needsQuotes = /[",\n]/.test(s);
          const escaped = s.replace(/"/g, '""');
          return needsQuotes ? `"${escaped}"` : escaped;
        };
        return [
          f?.id ?? '',
          category,
          f?.rating ?? '',
          f?.status ?? '',
          f?.createdAt ?? '',
          msg,
        ]
          .map(escapeCsv)
          .join(',');
      }),
    ];

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports-export-${type.toLowerCase()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };


  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-1">Comprehensive feedback analytics and insights</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => handleExport('PDF')} variant="secondary">
              <Download size={20} />
              Export PDF
            </Button>
            <Button onClick={() => handleExport('Excel')} variant="secondary">
              <Download size={20} />
              Export Excel
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-gray-600 text-sm">Total Feedback</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{feedback.length}</p>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-green-100">
            <p className="text-gray-600 text-sm">Customer Satisfaction</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{satisfactionScore}%</p>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
            <p className="text-gray-600 text-sm">Highest Rated</p>
            <p className="text-lg font-bold text-purple-600 mt-2">{highestRatedCategory?.name}</p>
            <p className="text-sm text-purple-500">{highestRatedCategory.rating}/5 ⭐</p>
          </Card>
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <p className="text-gray-600 text-sm">Avg Rating</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              {(feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length || 0).toFixed(1)}
            </p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trend */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Monthly Feedback Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#0ea5e9" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Rating Distribution */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Rating Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ratingDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Category Feedback */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Feedback by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Status Distribution */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Feedback Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Common Complaints */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Most Common Complaints</h2>
          <div className="space-y-3">
            {categoryData
              .sort((a, b) => b.value - a.value)
              .map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-700">#{idx + 1}</span>
                    <span className="text-gray-900">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      {(() => {
                        const maxValue = Math.max(...(categoryData || []).map((d) => d.value));
                        const safeMax = Number.isFinite(maxValue) && maxValue > 0 ? maxValue : 1;
                        const percent = (item.value / safeMax) * 100;
                        const clamped = Math.max(0, Math.min(100, percent));
                        return (
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${clamped}%` }}
                          />
                        );
                      })()}
                    </div>

                    <span className="font-bold text-gray-900 w-12 text-right">{item.value}</span>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Reports;
