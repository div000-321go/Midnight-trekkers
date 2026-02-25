import { Routes, Route, useLocation } from 'react-router-dom';
import { AdminAuthProvider, SiteSettingsProvider } from './context/AdminAuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AdminLayout from './components/admin/AdminLayout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import TreksPage from './pages/TreksPage';
import TrekDetailPage from './pages/TrekDetailPage';
import ContactPage from './pages/ContactPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AboutPage from './pages/AboutPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminTreks from './pages/admin/AdminTreks';
import AdminReviews from './pages/admin/AdminReviews';
import AdminSettings from './pages/admin/AdminSettings';
import AdminBookings from './pages/admin/AdminBookings';
import AdminBlogs from './pages/admin/AdminBlogs';
import AdminRoute from './components/auth/AdminRoute';

function App() {
  const location = useLocation();

  return (
    <AdminAuthProvider>
      <SiteSettingsProvider>
        <ScrollToTop />
        <div className={`min-h-screen flex flex-col font-sans text-dark bg-light`}>
          {/* Only show Navbar for non-admin routes */}
          {location.pathname !== '/admin/login' && <Navbar />}

          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/treks" element={<TreksPage />} />
              <Route path="/treks/:id" element={<TrekDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogsPage />} />
              <Route path="/blog/:id" element={<BlogDetailPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />

              {/* Admin Login (no layout) */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Admin Routes with AdminLayout */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminDashboard />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminDashboard />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/treks"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminTreks />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/reviews"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminReviews />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/bookings"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminBookings />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/blogs"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminBlogs />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <AdminRoute>
                    <AdminLayout>
                      <AdminSettings />
                    </AdminLayout>
                  </AdminRoute>
                }
              />
            </Routes>
          </main>

          {/* Only show Footer for non-admin routes */}
          {location.pathname !== '/admin/login' && <Footer />}
        </div>
      </SiteSettingsProvider>
    </AdminAuthProvider>
  );
}

export default App;
