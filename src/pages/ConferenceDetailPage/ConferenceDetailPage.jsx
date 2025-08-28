import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { mockConferences } from "../../data/mockData";
import Loading from "../../shared/Loading/Loading";
import ConferenceHeader from "../../components/ConferenceHeader/ConferenceHeader";
import PersonList from "../../components/ConferencePersonList/ConferencePersonList";
import "./ConferenceDetailPage.css";

const ConferenceDetailPage = () => {
   const { id } = useParams();
   const [conference, setConference] = useState(null);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      // Simuler un appel API pour récupérer les détails de la conférence
      const fetchConferenceDetail = () => {
         setTimeout(() => {
            const foundConference = mockConferences.find(
               (conf) => conf.id === id
            );
            setConference(foundConference);
            setLoading(false);
         }, 800);
      };

      fetchConferenceDetail();
   }, [id]);

   if (loading) {
      return <Loading text="Chargement des détails de la conférence..." />;
   }

   if (!conference) {
      return (
         <div className="conference-detail-page">
            <h1>Conférence non trouvée</h1>
            <p>Aucune conférence trouvée avec l'ID: {id}</p>
         </div>
      );
   }

   return (
      <div className="conference-detail-page">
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
