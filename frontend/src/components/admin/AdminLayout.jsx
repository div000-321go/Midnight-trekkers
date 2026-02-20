import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth, useSiteSettings } from '../../context/AdminAuthContext';
import {
  FiHome,
  FiMap,
  FiStar,
  FiCalendar,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiEdit3,
} from 'react-icons/fi';
import { useState } from 'react';

const AdminLayout = ({ children }) => {
  const { admin, logout } = useAdminAuth();
  const { settings } = useSiteSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const siteName = settings?.siteName || 'Midnight Trekkers';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { path: '/admin', icon: FiHome, label: 'Dashboard', exact: true },
    { path: '/admin/treks', icon: FiMap, label: 'Manage Treks' },
    { path: '/admin/reviews', icon: FiStar, label: 'Reviews' },
    { path: '/admin/bookings', icon: FiCalendar, label: 'Bookings' },
    { path: '/admin/blogs', icon: FiEdit3, label: 'Blogs' },
    { path: '/admin/settings', icon: FiSettings, label: 'Site Settings' },
  ];

  const isActive = (path, exact) => {
    if (exact) {
      return location.pathname === path || location.pathname === '/admin/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Positioned under the Global Navbar */}
      <aside
        className={`fixed top-20 left-0 bottom-0 w-64 bg-white shadow-xl z-30 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } border-r border-gray-100`}
      >
        <div className="p-4 space-y-2 mt-4 overflow-y-auto h-full pb-20">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest px-4 mb-4">Management</div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${active
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-600 hover:bg-green-50 hover:text-primary'
                  }`}
              >
                <Icon size={20} className={`${active ? 'text-white' : 'text-gray-400 group-hover:text-primary'}`} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-8 border-t border-gray-100 mt-8">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-gray-500 hover:bg-green-50 hover:text-green-600 transition-all font-medium"
            >
              <FiLogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Toggle (Small floating button since the header is gone) */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-2xl"
      >
        {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Main Content Area */}
      <main className="flex-grow lg:ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Internal Page Title */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {navItems.find(item => isActive(item.path, item.exact))?.label || 'Administration'}
              </h1>
              <p className="text-gray-500 text-sm">Welcome back, {admin?.email}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
