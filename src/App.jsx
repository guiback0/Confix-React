import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './shared/Layout/Layout';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/LoginPage/LoginPage';
import SignUpPage from './pages/SignUpPage/SignUpPage';
import ConferenceDetailPage from './pages/ConferenceDetailPage/ConferenceDetailPage';
import AdminUsersPage from './pages/AdminUsersPage/AdminUsersPage';
import AdminConferencesPage from './pages/AdminConferencesPage/AdminConferencesPage';

import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/conference/:id" element={<ConferenceDetailPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/conferences" element={<AdminConferencesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
