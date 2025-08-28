import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { mockConferences } from "../../data/mockData";
import conferenceService from "../../services/conferenceService";
import Loading from "../../shared/Loading/Loading";
import ConferenceHeader from "../../components/ConferenceHeader/ConferenceHeader";
import PersonList from "../../components/ConferencePersonList/ConferencePersonList";
import "./ConferenceDetailPage.css";

const ConferenceDetailPage = () => {
   const { id } = useParams();
   const [conference, setConference] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const [useApi, setUseApi] = useState(true);

   useEffect(() => {
      const fetchConferenceDetail = async () => {
         try {
            setLoading(true);
            setError(null);
            
            if (useApi) {
               // Try API first
               const response = await conferenceService.getConferenceById(id);
               setConference(response.data);
            } else {
               // Fallback to mock data
               const foundConference = mockConferences.find((conf) => conf.id === id);
               setConference(foundConference);
            }
         } catch (error) {
            console.error('Error fetching conference detail:', error);
            setError(error.message);
            
            // Fallback to mock data if API fails
            console.log('Falling back to mock data for conference detail...');
            const foundConference = mockConferences.find((conf) => conf.id === id);
            setConference(foundConference);
            setUseApi(false);
         } finally {
            setLoading(false);
         }
      };

      fetchConferenceDetail();
   }, [id, useApi]);

   if (loading) {
      return <Loading text="Chargement des détails de la conférence..." />;
   }

   if (!conference) {
      return (
         <div className="conference-detail-page">
            <h1>Conférence non trouvée</h1>
            <p>Aucune conférence trouvée avec l'ID: {id}</p>
            {error && !useApi && (
               <div style={{ 
                  backgroundColor: '#fff3cd', 
                  color: '#856404', 
                  padding: '0.75rem', 
                  marginTop: '1rem',
                  borderRadius: '4px',
                  border: '1px solid #ffeaa7'
               }}>
                  ⚠️ Serveur API non disponible - Vérifiez que la conférence existe
               </div>
            )}
         </div>
      );
   }

   return (
      <div className="conference-detail-page">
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
         
         <ConferenceHeader conference={conference} />

         <div className="conference-content">
            <div className="conference-description">
               <h2>Description</h2>
               <p>{conference.description}</p>
            </div>

            {conference.content && (
               <div className="conference-detailed-content">
                  <h2>Contenu détaillé</h2>
                  <p>{conference.content}</p>
               </div>
            )}

            {conference.osMap && (
               <div className="conference-detailed-content">
                  <h2>Localisation</h2>
                  <p>{conference.osMap.addressl1} </p>
                  {conference.osMap.addressl2 && (
                     <p>{conference.osMap.addressl2}</p>
                  )}
                  <p>
                     {conference.osMap.postalCode} {conference.osMap.city}
                  </p>
               </div>
            )}

            <PersonList
               people={conference.speakers}
               title="Intervenants"
               type="speakers"
            />

            <PersonList
               people={conference.stakeholders}
               title="Parties prenantes"
               type="stakeholders"
            />
         </div>
      </div>
   );
};

export default ConferenceDetailPage;
