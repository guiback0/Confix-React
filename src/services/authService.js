import axios from 'axios';

const API_BASE_URL = 'http://localhost:4555';
const TOKEN_KEY = 'auth_token';
const USER_KEY = 'current_user';

// Configure axios defaults
axios.defaults.baseURL = API_BASE_URL;

// Add interceptor to include token in requests
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const authService = {
  // Login user with credentials
  async login(credentials) {
    try {
      const response = await axios.post('/login', credentials);
      
      // The API returns the token directly as a string, not in an object
      let token;
      if (typeof response.data === 'string') {
        token = response.data;
      } else {
        // Fallback: try different possible token field names
        token = response.data.Token || response.data.token || response.data.accessToken;
      }
      
      if (token) {
        localStorage.setItem(TOKEN_KEY, token);
        
        // Store basic user info
        const userInfo = { id: credentials.id, type: 'user' };
        localStorage.setItem(USER_KEY, JSON.stringify(userInfo));
        
        return { success: true, token: token, user: userInfo };
      }
      
      throw new Error('No token received from server');
    } catch (error) {
      console.error('Login error:', error);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        throw new Error('Identifiants incorrects');
      }
      
      throw new Error(
        error.response?.data?.message || 
        'Erreur de connexion. Vérifiez que le serveur est démarré.'
      );
    }
  },

  // Sign up new user
  async signup(credentials) {
    try {
      const response = await axios.post('/signup', credentials);
      return { success: true, user: response.data.user };
    } catch (error) {
      console.error('Signup error:', error);
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de l\'inscription. Cet identifiant est peut-être déjà utilisé.'
      );
    }
  },

  // Logout user and clear local storage
  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  // Get current user from localStorage or API
  async getCurrentUser() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;

    // Try to get cached user first
    const cachedUser = localStorage.getItem(USER_KEY);
    if (cachedUser) {
      try {
        return JSON.parse(cachedUser);
      } catch (error) {
        console.error('Error parsing cached user:', error);
      }
    }

    // If no cached user, we'll need to implement a user endpoint
    // For now, return basic user info
    return { id: 'current_user', type: 'user' };
  },

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem(TOKEN_KEY);
    return !!token;
  },

  // Check if current user is admin
  async isAdmin() {
    if (!this.isAuthenticated()) {
      return false;
    }

    try {
      const response = await axios.get('/isadmin');
      return response.data.isAdmin;
    } catch (error) {
      console.error('Error checking admin status:', error);
      return false;
    }
  },

  // Get stored token
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }
};

export default authService;