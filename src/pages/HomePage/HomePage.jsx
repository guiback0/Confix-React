import { useState, useEffect } from "react";
import ConferencesCardList from "../../components/ConferencesCardList/ConferencesCardList";
import Loading from "../../shared/Loading/Loading";
import { mockConferences } from "../../data/mockData";
import conferenceService from "../../services/conferenceService";
import "./HomePage.css";

const HomePage = () => {
   const [conferences, setConferences] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const [useApi, setUseApi] = useState(true);

   useEffect(() => {
      const fetchConferences = async () => {
         try {
            setLoading(true);
            setError(null);
            
            if (useApi) {
               // Try API first
               const response = await conferenceService.getAllConferences();
               setConferences(response.data || []);
            } else {
               // Fallback to mock data
               setConferences(mockConferences);
            }
         } catch (error) {
            console.error('Error fetching conferences:', error);
            setError(error.message);
            
            // Fallback to mock data if API fails
            console.log('Falling back to mock data...');
            setConferences(mockConferences);
            setUseApi(false);
         } finally {
            setLoading(false);
         }
      };

      fetchConferences();
   }, [useApi]);

   if (loading) {
      return <Loading text="Chargement des conférences..." />;
   }

   return (
      <div className="home-page">
         <h1>Liste des Conférences</h1>
         <p className="subtitle">
            Bienvenue sur notre plateforme de gestion de conférences.
            {!useApi && <span style={{ color: '#e74c3c' }}> (Mode hors ligne)</span>}
         </p>

         {error && !useApi && (
            <div style={{ 
               backgroundColor: '#fff3cd', 
               color: '#856404', 
               padding: '0.75rem', 
               marginBottom: '1rem',
               borderRadius: '4px',
               border: '1px solid #ffeaa7'
            }}>
               ⚠️ Serveur API non disponible - Utilisation des données de démonstration
            </div>
         )}

         <ConferencesCardList conferences={conferences} />
      </div>
   );
};

export default HomePage;
