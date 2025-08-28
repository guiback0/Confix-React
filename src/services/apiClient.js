import axios from 'axios';

const API_BASE_URL = 'http://localhost:4555';
const TOKEN_KEY = 'auth_token';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor to add authentication token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);

    // Handle different error cases
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          console.error('Unauthorized - Token may be invalid or expired');
          // Clear invalid token
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem('current_user');
          // Redirect to login if not already there
          if (window.location.pathname !== '/login' && window.location.pathname !== '/signup') {
            window.location.href = '/login';
          }
          break;
        case 403:
          console.error('Forbidden - Insufficient permissions');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Internal server error');
          break;
        default:
          console.error(`API Error ${status}:`, data?.message || 'Unknown error');
      }
      
      // Return structured error
      return Promise.reject({
        status,
        message: data?.message || `Error ${status}`,
        data: data
      });
    } else if (error.request) {
      // Network error
      console.error('Network error - Server may be unavailable:', error.request);
      return Promise.reject({
        status: 0,
        message: 'Erreur réseau. Vérifiez que le serveur est démarré sur http://localhost:4555',
        data: null
      });
    } else {
      // Request setup error
      console.error('Request setup error:', error.message);
      return Promise.reject({
        status: -1,
        message: error.message,
        data: null
      });
    }
  }
);

export default apiClient;