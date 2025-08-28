import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './shared/Layout/Layout';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/LoginPage/LoginPage';
import SignUpPage from './pages/SignUpPage/SignUpPage';
import ConferenceDetailPage from './pages/ConferenceDetailPage/ConferenceDetailPage';
import AdminUsersPage from './pages/AdminUsersPage/AdminUsersPage';
import AdminConferencesPage from './pages/AdminConferencesPage/AdminConferencesPage';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';

import './App.css';

// Component to redirect authenticated users away from auth pages
const AuthPageWrapper = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  // If already authenticated, redirect to home
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Component to protect public routes (redirect to login if not authenticated)
const PublicRouteProtection = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div>Chargement...</div>;
  }
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Public routes that require authentication */}
            <Route path="/" element={
              <PublicRouteProtection>
                <HomePage />
              </PublicRouteProtection>
            } />
            <Route path="/conference/:id" element={
              <PublicRouteProtection>
                <ConferenceDetailPage />
              </PublicRouteProtection>
            } />
            
            {/* Admin-only routes */}
            <Route path="/admin/users" element={
              <PrivateRoute requireAdmin={true}>
                <AdminUsersPage />
              </PrivateRoute>
            } />
            <Route path="/admin/conferences" element={
              <PrivateRoute requireAdmin={true}>
                <AdminConferencesPage />
              </PrivateRoute>
            } />
            
            {/* Auth routes - redirect to home if already authenticated */}
            <Route path="/login" element={
              <AuthPageWrapper>
                <LoginPage />
              </AuthPageWrapper>
            } />
            <Route path="/signup" element={
              <AuthPageWrapper>
                <SignUpPage />
              </AuthPageWrapper>
            } />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
