import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import Button from "../Button/Button";
import "./Layout.css";

const Layout = ({ children }) => {
   const { user, isAdmin, isAuthenticated, logout } = useAuth();

   const handleLogout = () => {
      logout();
      // Optionally redirect to home page
      window.location.href = '/';
   };

   return (
      <div className="layout">
         <header className="layout-header">
            <nav className="layout-nav">
               <Link to="/" className="layout-nav-logo">
                  Confix
               </Link>
               <ul className="layout-nav-links">
                  <li>
                     <Link to="/" className="layout-nav-link">
                        Accueil
                     </Link>
                  </li>
                  
                  {/* Admin-only links */}
                  {isAuthenticated && isAdmin && (
                     <>
                        <li>
                           <Link to="/admin/conferences" className="layout-nav-link">
                              Conférences
                           </Link>
                        </li>
                        <li>
                           <Link to="/admin/users" className="layout-nav-link">
                              Utilisateurs
                           </Link>
                        </li>
                     </>
                  )}
                  
                  {/* Authentication links */}
                  {!isAuthenticated ? (
                     <>
                        <li>
                           <Link to="/login" className="layout-nav-link">
                              Connexion
                           </Link>
                        </li>
                        <li>
                           <Link to="/signup" className="layout-nav-link">
                              Inscription
                           </Link>
                        </li>
                     </>
                  ) : (
                     <li className="layout-user-info">
                        <span className="layout-user-name">
                           Bonjour, {user?.id || 'Utilisateur'} {isAdmin && '(Admin)'}
                        </span>
                        <Button 
                           onClick={handleLogout} 
                           variant="secondary" 
                           style={{ fontSize: '0.9rem', padding: '0.25rem 0.5rem' }}
                        >
                           Déconnexion
                        </Button>
                     </li>
                  )}
               </ul>
            </nav>
         </header>

         <main className="layout-main">{children}</main>

         <footer className="layout-footer">
            <p>&copy; 2025 Confix - Gestion de conférences</p>
         </footer>
      </div>
   );
};

export default Layout;
