import { Link } from "react-router-dom";
import "./Layout.css";

const Layout = ({ children }) => {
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
