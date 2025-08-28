import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../shared/Button/Button';
import './SignUpPage.css';

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    id: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      setLoading(false);
      return;
    }

    try {
      await signup({
        id: formData.id,
        password: formData.password
      });
      
      setSuccess('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      
      // Redirect to login page after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <h1>Inscription</h1>
      <form onSubmit={handleSubmit} className="signup-form">
        {error && (
          <div className="error-message" style={{ 
            color: 'red', 
            marginBottom: '1rem', 
            padding: '0.5rem', 
            backgroundColor: '#fee', 
            border: '1px solid #fcc',
            borderRadius: '4px'
          }}>
            {error}
          </div>
        )}
        
        {success && (
          <div className="success-message" style={{ 
            color: 'green', 
            marginBottom: '1rem', 
            padding: '0.5rem', 
            backgroundColor: '#efe', 
            border: '1px solid #cfc',
            borderRadius: '4px'
          }}>
            {success}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="id">Identifiant:</label>
          <input
            type="text"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleChange}
            disabled={loading || success}
            autoComplete="username"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mot de passe:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            disabled={loading || success}
            autoComplete="new-password"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirmer le mot de passe:</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={loading || success}
            autoComplete="new-password"
            required
          />
        </div>
        <Button type="submit" variant="success" disabled={loading || success}>
          {loading ? 'Inscription...' : 'S\'inscrire'}
        </Button>
      </form>
    </div>
  );
};

export default SignUpPage;