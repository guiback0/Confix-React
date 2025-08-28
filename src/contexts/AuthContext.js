import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication status on mount
  useEffect(() => {
    const initAuth = async () => {
      if (authService.isAuthenticated()) {
        try {
          const currentUser = await authService.getCurrentUser();
          const adminStatus = await authService.isAdmin();
          
          setUser(currentUser);
          setIsAdmin(adminStatus);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Auth initialization error:', error);
          // Clear invalid token and reset state
          authService.logout();
          setUser(null);
          setIsAdmin(false);
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const result = await authService.login(credentials);
      setUser(result.user);
      setIsAuthenticated(true);
      
      // Check admin status after login
      const adminStatus = await authService.isAdmin();
      setIsAdmin(adminStatus);
      
      return result;
    } catch (error) {
      throw error;
    }
  };

  const signup = async (credentials) => {
    try {
      const result = await authService.signup(credentials);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAdmin(false);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAdmin,
    loading,
    isAuthenticated,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};