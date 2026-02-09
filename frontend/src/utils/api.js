import axios from 'axios';

// Determine API URL based on environment
const getApiUrl = () => {
  // If explicitly set, use that
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  
  // In production (on Vercel), the API URL must be set
  if (import.meta.env.PROD) {
    console.warn('⚠️ VITE_API_URL not set! API calls may fail.');
    // Fallback to common Render URL pattern - will be updated
    return 'https://midnight-trekkers.onrender.com/api';
  }
  
  // Development fallback
  return 'http://localhost:5000/api';
};

const API_URL = getApiUrl();
console.log('🌐 API URL:', API_URL);

// Create axios instance with timeout
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

// Helper function to delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to check if error is retryable
const isRetryableError = (error) => {
  // Network errors
  if (!error.response) return true;
  
  // Server errors (5xx) are retryable
  if (error.response.status >= 500) return true;
  
  // 429 Too Many Requests - retry after delay
  if (error.response.status === 429) return true;
  
  return false;
};

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    // Check for specialized admin token first, then fall back to general token
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add retry count to config
    config.retryCount = config.retryCount || 0;
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors with retry logic
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    
    // If error is retryable and we haven't exceeded max retries
    if (isRetryableError(error) && config.retryCount < MAX_RETRIES) {
      config.retryCount += 1;
      
      console.log(`🔄 Retrying request (${config.retryCount}/${MAX_RETRIES}): ${config.url}`);
      
      // Wait before retrying
      await delay(RETRY_DELAY * config.retryCount);
      
      // Retry the request
      return api(config);
    }
    
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      // Check if the request was to an admin endpoint
      const isAdminRequest = config.url?.includes('/admin/');
      
      if (isAdminRequest || localStorage.getItem('adminToken')) {
        localStorage.removeItem('adminToken');
        // Only redirect if not already on login page
        if (!window.location.pathname.includes('/admin/login')) {
          console.log('🔒 Admin session expired. Redirecting to login...');
          window.location.href = '/admin/login';
        }
      } else {
        localStorage.removeItem('token');
        if (!window.location.pathname.includes('/login')) {
          console.log('🔒 Session expired. Redirecting to login...');
          window.location.href = '/login';
        }
      }
      
      return Promise.reject(error);
    }
    
    // Handle network errors with user-friendly message
    if (!error.response) {
      error.message = 'Network error. Please check your connection and try again.';
      console.error('❌ Network Error:', error.message);
    }
    
    // Handle specific HTTP status codes
    if (error.response) {
      switch (error.response.status) {
        case 403:
          error.message = 'You do not have permission to perform this action.';
          break;
        case 404:
          error.message = error.response.data?.message || 'Resource not found.';
          break;
        case 429:
          error.message = 'Too many requests. Please wait a moment and try again.';
          break;
        case 500:
          error.message = 'Server error. Please try again later.';
          break;
        case 503:
          error.message = 'Service temporarily unavailable. Please try again.';
          break;
        default:
          break;
      }
    }
    
    return Promise.reject(error);
  }
);

// Export a function to check API health
export const checkApiHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    return { status: 'ERROR', database: 'unknown' };
  }
};

export default api;

