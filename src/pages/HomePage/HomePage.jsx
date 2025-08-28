import { useState, useEffect } from "react";
import ConferencesCardList from "../../components/ConferencesCardList/ConferencesCardList";
import Loading from "../../shared/Loading/Loading";
import { mockConferences } from "../../data/mockData";
import "./HomePage.css";

const HomePage = () => {
   const [conferences, setConferences] = useState([]);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      // Simuler un appel API
      const fetchConferences = () => {
         setTimeout(() => {
            setConferences(mockConferences);
            setLoading(false);
         }, 500);
      };

      fetchConferences();
   }, []);

   if (loading) {
      return <Loading text="Chargement des conférences..." />;
   }

   return (
      <div className="home-page">
         <h1>Liste des Conférences</h1>
         <p className="subtitle">
            Bienvenue sur notre plateforme de gestion de conférences.
         </p>

         <ConferencesCardList conferences={conferences} />
      </div>
   );
};

export default HomePage;
