import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, MessageSquare, Star, CheckCircle, Clock, Zap } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, StatCard } from '../components/Common';
import useDataStore from '../store/dataStore';
import { formatDate } from '../utils/formatDate';

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [feedbackTrend, setFeedbackTrend] = useState([]);
  const [ratingsTrend, setRatingsTrend] = useState([]);
  const [categoryDist, setCategoryDist] = useState([]);
  const [loading, setLoading] = useState(true);

  const getDashboardStats = useDataStore((state) => state.getDashboardStats);
  const getFeedbackTrendData = useDataStore((state) => state.getFeedbackTrend);
  const getRatingsTrendData = useDataStore((state) => state.getRatingsTrend);
  const getCategoryDistributionData = useDataStore((state) => state.getCategoryDistribution);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [statsData, feedbackData, ratingsData, categoryData] = await Promise.all([
          getDashboardStats(),
          getFeedbackTrendData(),
          getRatingsTrendData(),
          getCategoryDistributionData(),
        ]);
        
        setStats(statsData || {});
        setFeedbackTrend(Array.isArray(feedbackData) ? feedbackData : []);
        setRatingsTrend(Array.isArray(ratingsData) ? ratingsData : []);
        setCategoryDist(Array.isArray(categoryData) ? categoryData : []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [getDashboardStats, getFeedbackTrendData, getRatingsTrendData, getCategoryDistributionData]);

  const chartData = [
    { name: 'Jan', feedback: 45, resolved: 30 },
    { name: 'Feb', feedback: 52, resolved: 38 },
    { name: 'Mar', feedback: 48, resolved: 32 },
    { name: 'Apr', feedback: 61, resolved: 45 },
    { name: 'May', feedback: 55, resolved: 40 },
    { name: 'Jun', feedback: 67, resolved: 50 },
  ];

  const ratingData = [
    { name: '5 Stars', value: 450, color: '#10b981' },
    { name: '4 Stars', value: 300, color: '#3b82f6' },
    { name: '3 Stars', value: 200, color: '#f59e0b' },
    { name: '2 Stars', value: 100, color: '#ef4444' },
    { name: '1 Star', value: 50, color: '#6b7280' },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's an overview of your feedback system.</p>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Feedback"
            value={stats.totalFeedback}
            icon={MessageSquare}
            color="blue"
            trend={12}
          />
          <StatCard
            title="Average Rating"
            value={`${stats.averageRating} / 5`}
            icon={Star}
            color="yellow"
          />
          <StatCard
            title="Pending Reviews"
            value={stats.pendingFeedback}
            icon={Clock}
            color="red"
          />
          <StatCard
            title="Resolved"
            value={stats.resolvedFeedback}
            icon={CheckCircle}
            color="green"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Feedback Trend */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Feedback per Month</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="feedback" stroke="#0ea5e9" name="Total Feedback" />
                <Line type="monotone" dataKey="resolved" stroke="#10b981" name="Resolved" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Ratings Distribution */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Ratings Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ratingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {ratingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2 text-sm">
              {ratingData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <span className="font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Category Distribution */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Category Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryDist || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Top Complaint Categories */}
          <Card>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Top Complaint Categories</h2>
            <div className="space-y-4">
              {[
                { name: 'Food Quality', count: 156, percentage: 35 },
                { name: 'Staff Service', count: 128, percentage: 28 },
                { name: 'Cleanliness', count: 95, percentage: 21 },
                { name: 'Delivery Speed', count: 72, percentage: 16 },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <span className="text-sm font-bold text-gray-900">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Submissions */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Submissions</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Customer</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Message</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Rating</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentSubmissions?.map((submission) => (
                  <tr key={submission.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3 text-gray-900">{submission.customerName}</td>
                    <td className="px-6 py-3 text-gray-600 truncate max-w-xs">{submission.message}</td>
                    <td className="px-6 py-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {submission.rating}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        submission.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                        submission.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {submission.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-gray-500 text-xs">
                      {formatDate(submission.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
