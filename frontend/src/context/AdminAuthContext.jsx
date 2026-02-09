import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const AdminAuthContext = createContext();

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    return {
      admin: null,
      loading: false,
      login: () => Promise.resolve({ success: false }),
      logout: () => { },
      fetchAdmin: () => { },
    };
  }
  return context;
};

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const sessionCheckInterval = useRef(null);

  const fetchAdmin = useCallback(async (silent = false) => {
    try {
      const res = await api.get('/admin/auth/me');
      setAdmin(res.data.admin);
      return true;
    } catch (error) {
      const status = error.response?.status;
      const code = error.response?.data?.code;

      if (status === 401 || status === 403) {
        localStorage.removeItem('adminToken');
        setAdmin(null);

        // Show toast only if not silent and token expired
        if (!silent && code === 'TOKEN_EXPIRED') {
          toast.error('Session expired. Please login again.');
        }
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial auth check
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      fetchAdmin(true); // Silent on initial load
    } else {
      setLoading(false);
    }
  }, [fetchAdmin]);

  // Periodic session validation - check every 5 minutes
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token || !admin) return;

    // Clear any existing interval
    if (sessionCheckInterval.current) {
      clearInterval(sessionCheckInterval.current);
    }

    // Check session validity every 5 minutes
    sessionCheckInterval.current = setInterval(async () => {
      const token = localStorage.getItem('adminToken');
      if (token) {
        const isValid = await fetchAdmin(true); // Silent check
        if (!isValid) {
          console.log('🔒 Admin session became invalid');
        }
      }
    }, 5 * 60 * 1000); // 5 minutes

    return () => {
      if (sessionCheckInterval.current) {
        clearInterval(sessionCheckInterval.current);
      }
    };
  }, [admin, fetchAdmin]);

  const login = async (email, password) => {
    try {
      const res = await api.post('/admin/auth/login', { email, password });
      const { token, admin } = res.data;
      localStorage.setItem('adminToken', token);
      setAdmin(admin);
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      return { success: false, message };
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
    if (sessionCheckInterval.current) {
      clearInterval(sessionCheckInterval.current);
    }
    toast.success('Logged out successfully');
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, login, logout, fetchAdmin }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

const SiteSettingsContext = createContext();

export const useSiteSettings = () => useContext(SiteSettingsContext);

const defaultSettings = {
  siteName: 'Midnight Trekkers',
  contactPhone: '+91 98765 43210',
  contactEmail: 'midnighttrekkers@gmail.com',
  contactAddress: 'Mumbai, Maharashtra',
  heroBannerImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
  heroTitle: 'Conquer Heights.',
  heroSubtitle: 'Discover Yourself.',
  heroDescription: 'Embark on epic mountain adventures that challenge your limits and reward your spirit.',
  heroUseVideo: false,
  heroVideoUrl: '',
  ctaTitle: 'Ready for Your Next Adventure?',
  ctaDescription: 'Join thousands of adventurers who have discovered the soul of the Himalayas with us.',
  ctaButtonText: 'Start Your Journey',
  socialInstagram: '',
  socialFacebook: '',
  socialTwitter: ''
};

export const SiteSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [lastSync, setLastSync] = useState(Date.now());

  const fetchSettings = useCallback(async () => {
    try {
      const res = await api.get(`/settings?cb=${Date.now()}`);
      if (res.data.data) {
        // Merge fetched settings with defaults to ensure no blank fields
        setSettings(prev => ({
          ...defaultSettings,
          ...res.data.data
        }));
      }
    } catch (error) {
      console.error('Sync Error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch and storage listener
  useEffect(() => {
    fetchSettings();

    const handleStorageChange = (e) => {
      // Listen for any data update signal
      if (e.key === 'global_data_updated') {
        fetchSettings();
        setLastSync(Date.now());
      }
    };
    window.addEventListener('storage', handleStorageChange);

    // Safety Net: Poll settings every 10 seconds to ensure consistency 
    // without requiring manual refresh in most cases
    const interval = setInterval(fetchSettings, 10000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [fetchSettings]);

  // Update browser title
  useEffect(() => {
    if (settings?.siteName) {
      document.title = settings.siteName;
    }
  }, [settings?.siteName]);

  const triggerRefresh = async () => {
    await fetchSettings();
    localStorage.setItem('global_data_updated', Date.now().toString());
    setLastSync(Date.now());
  };

  return (
    <SiteSettingsContext.Provider value={{
      settings,
      loading,
      lastSync,
      fetchSettings: triggerRefresh
    }}>
      {children}
    </SiteSettingsContext.Provider>
  );
};
