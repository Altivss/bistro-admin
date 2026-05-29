import React, { useMemo, useEffect } from 'react';
import { Star, TrendingUp, TrendingDown } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Card, Badge, StatCard } from '../components/Common';
import useDataStore from '../store/dataStore';

const Ratings = () => {
  const { feedback, fetchFeedback } = useDataStore();

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const stats = useMemo(() => {
    const ratings = (feedback ?? [])
      .map((f) => f?.rating)
      .filter((r) => Number.isFinite(Number(r)))
      .map((r) => Number(r));

    const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    ratings.forEach((r) => {
      if (ratingCounts[r] !== undefined) ratingCounts[r]++;
    });

    const total = ratings.length;
    const avg = total > 0 ? ratings.reduce((a, b) => a + b, 0) / total : 0;

    return {
      average: avg.toFixed(1),
      total,
      ratingCounts,
      highRatings: ratingCounts[5] + ratingCounts[4],
      lowRatings: ratingCounts[1] + ratingCounts[2],
    };
  }, [feedback]);

  const byCategory = useMemo(() => {
    const categoryStats = {};
    feedback.forEach((f) => {
      const categoryName = f?.category?.name ?? 'Uncategorized';

      if (!categoryStats[categoryName]) {
        categoryStats[categoryName] = { ratings: [], count: 0 };
      }

      const r = Number(f?.rating);
      if (Number.isFinite(r) && r >= 1 && r <= 5) {
        categoryStats[categoryName].ratings.push(r);
      }
      categoryStats[categoryName].count++;
    });

    return Object.entries(categoryStats).map(([name, data]) => ({
      name,
      average: (data.ratings.reduce((a, b) => a + b, 0) / data.ratings.length).toFixed(1),
      count: data.count,
      highRatings: data.ratings.filter(r => r >= 4).length,
      lowRatings: data.ratings.filter(r => r <= 2).length,
    })).sort((a, b) => parseFloat(b.average) - parseFloat(a.average));
  }, [feedback]);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Rating Management</h1>
          <p className="text-gray-600 mt-1">Monitor and analyze customer ratings</p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Average Rating"
            value={`${stats.average} / 5`}
            icon={Star}
            color="yellow"
          />
          <StatCard
            title="Total Ratings"
            value={stats.total}
            icon={Star}
            color="blue"
          />
          <StatCard
            title="High Ratings (4-5)"
            value={stats.highRatings}
            icon={TrendingUp}
            color="green"
          />
          <StatCard
            title="Low Ratings (1-2)"
            value={stats.lowRatings}
            icon={TrendingDown}
            color="red"
          />
        </div>

        {/* Rating Distribution */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-6">Rating Distribution</h2>
          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = stats.ratingCounts[rating];
              const percentage = (count / stats.total) * 100 || 0;
              return (
                <div key={rating}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {'⭐'.repeat(rating)} {rating} Star{rating !== 1 ? 's' : ''}
                    </span>
                    <span className="text-sm font-bold text-gray-900">{count} ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        rating >= 4 ? 'bg-green-500' : rating === 3 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* By Category */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-6">Average Rating by Category</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Category</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Avg Rating</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Total</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">High (4-5)</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Low (1-2)</th>
                </tr>
              </thead>
              <tbody>
                {byCategory.map((cat) => (
                  <tr key={cat.name} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{cat.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">{cat.average}</span>
                        <span className="text-yellow-500">{'⭐'.repeat(Math.round(parseFloat(cat.average)))}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{cat.count}</td>
                    <td className="px-6 py-4">
                      <Badge variant="green">{cat.highRatings}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="red">{cat.lowRatings}</Badge>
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

export default Ratings;
