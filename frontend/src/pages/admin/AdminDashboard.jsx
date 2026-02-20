import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShield, FiMap, FiStar, FiTrendingUp, FiArrowRight, FiUsers, FiCalendar } from 'react-icons/fi';
import api from '../../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats?.totalBookings || 0, // Assuming API returns totalBookings
      icon: FiCalendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      link: '/admin/bookings',
    },
    {
      title: 'Active Treks',
      value: stats?.totalTreks || 0,
      icon: FiMap,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-100',
      link: '/admin/treks',
    },
    {
      title: 'Total Reviews',
      value: stats?.totalReviews || 0,
      icon: FiStar,
      color: 'text-amber-500',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-100',
      link: '/admin/reviews',
    },
    {
      title: 'Registered Users',
      value: stats?.totalUsers || 0, // Assuming API returns totalUsers.
      // Fallback to featured stats if totalUsers isn't available
      displayName: stats?.totalUsers !== undefined ? 'Users' : 'Featured Treks',
      displayValue: stats?.totalUsers !== undefined ? stats.totalUsers : (stats?.featuredTreks || 0),
      icon: stats?.totalUsers !== undefined ? FiUsers : FiTrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-100',
      link: '/admin/users',
    },
  ];

  // Prepare chart data
  const chartData = stats?.monthlyTreks?.map((item) => ({
    month: `${item._id.month}/${item._id.year}`,
    treks: item.count,
  })) || [];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex justify-between items-end"
      >
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Dashboard Overview</h1>
          <p className="text-gray-500">Welcome back! Here's what's happening with your platform today.</p>
        </div>
        <div className="text-sm text-gray-500 font-medium bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          const CardContent = (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-xl p-6 shadow-sm border ${stat.borderColor} hover:shadow-md transition-all duration-300 group`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} />
                </div>
                {stat.link && (
                  <div className="text-gray-300 group-hover:text-primary transition-colors">
                    <FiArrowRight />
                  </div>
                )}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.displayValue !== undefined ? stat.displayValue : stat.value}</div>
              <div className="text-gray-500 text-sm font-medium">{stat.displayName || stat.title}</div>
            </motion.div>
          );

          return stat.link ? (
            <Link key={index} to={stat.link}>
              {CardContent}
            </Link>
          ) : (
            <div key={index}>{CardContent}</div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Monthly Growth Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Monthly Growth Analytics</h2>
            <select className="text-sm border-gray-300 rounded-md text-gray-500 bg-gray-50 px-2 py-1 focus:ring-primary focus:border-primary">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>

          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#9ca3af"
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis
                  stroke="#9ca3af"
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    color: '#1f2937'
                  }}
                />
                <Bar
                  dataKey="treks"
                  fill="#16A34A"
                  radius={[4, 4, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-20 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
              No data available for charts
            </div>
          )}
        </motion.div>

        {/* Recent Activity / Treks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Treks</h2>
            <Link to="/admin/treks" className="text-primary hover:text-green-700 text-sm font-semibold hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4 overflow-y-auto max-h-[320px] pr-2 custom-scrollbar">
            {stats?.recentTreks && stats.recentTreks.length > 0 ? (
              stats.recentTreks.map((trek, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 hover:bg-green-50 rounded-lg transition-colors group">
                  <div>
                    <div className="font-semibold text-gray-800 group-hover:text-primary transition-colors">{trek.title}</div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center">
                      <FiCalendar className="mr-1" size={10} />
                      {new Date(trek.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded shadow-sm border border-gray-100">
                      <FiStar className="text-amber-400 fill-amber-400" size={12} />
                      <span className="text-xs font-bold text-gray-700">{trek.rating || 0}</span>
                    </div>
                    <span className="text-xs text-gray-400 mt-1">
                      {trek.difficulty}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p>No recent treks found</p>
                <Link to="/admin/treks/new" className="text-primary text-sm mt-2 inline-block font-medium hover:underline">Create your first trek</Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Popular Treks Quick View */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Top Performing Treks</h2>
          <span className="text-sm text-gray-500">Based on user reviews and ratings</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats?.popularTreks && stats.popularTreks.length > 0 ? (
            stats.popularTreks.map((trek, index) => (
              <div key={index} className="p-5 bg-gray-50 rounded-xl hover:shadow-md transition-shadow border border-gray-100">
                <div className="flex justify-between items-start mb-3">
                  <div className="font-bold text-gray-800 text-lg">{trek.title}</div>
                  <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded font-bold uppercase">Active</div>
                </div>

                <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-1">
                    <FiStar className="text-amber-400 fill-amber-400" size={16} />
                    <span className="font-bold text-gray-700">{trek.rating || 0}</span>
                  </div>
                  <span className="text-gray-500 font-medium">{trek.numReviews || 0} reviews</span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-gray-500">No popular treks data available yet.</div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
