import { useState, useEffect, useMemo } from "react";
import { mockConferences } from "../../data/mockData";
import conferenceService from "../../services/conferenceService";
import Button from "../../shared/Button/Button";
import SearchBar from "../../shared/SearchBar/SearchBar";
import Rows from "../../shared/Rows/Rows";
import Pagination from "../../shared/Pagination/Pagination";
import Modal from "../../shared/Modal/Modal";
import Loading from "../../shared/Loading/Loading";
import ConferenceForm from "../../components/ConferenceForm/ConferenceForm";
import "./AdminConferencesPage.css";

const AdminConferencesPage = () => {
   const [conferences, setConferences] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const [useApi, setUseApi] = useState(true);
   const [searchTerm, setSearchTerm] = useState("");
   const [currentPage, setCurrentPage] = useState(1);
   const [showForm, setShowForm] = useState(false);
   const [editingConference, setEditingConference] = useState(null);
   const [modalConfig, setModalConfig] = useState({
      isOpen: false,
      title: "",
      message: "",
      type: "confirm",
      onConfirm: null,
      confirmText: "Confirmer",
      cancelText: "Annuler",
   });

   const itemsPerPage = 5;

   // Load conferences on component mount
   useEffect(() => {
      const fetchConferences = async () => {
         try {
            setLoading(true);
            setError(null);

            if (useApi) {
               const response = await conferenceService.getAllConferences();
               setConferences(response.data || []);
            } else {
               setConferences(mockConferences);
            }
         } catch (error) {
            console.error("Error fetching conferences:", error);
            setError(error.message);

            // Fallback to mock data if API fails
            console.log("Falling back to mock data for conferences...");
            setConferences(mockConferences);
            setUseApi(false);
         } finally {
            setLoading(false);
         }
      };

      fetchConferences();
   }, [useApi]);

   // Filtrer les conférences selon le terme de recherche
   const filteredConferences = useMemo(() => {
      if (!searchTerm) return conferences;

      return conferences.filter(
         (conference) =>
            conference.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conference.description
               .toLowerCase()
               .includes(searchTerm.toLowerCase()) ||
            conference.osMap?.city
               ?.toLowerCase()
               .includes(searchTerm.toLowerCase())
      );
   }, [conferences, searchTerm]);

   // Pagination
   const totalPages = Math.ceil(filteredConferences.length / itemsPerPage);
   const startIndex = (currentPage - 1) * itemsPerPage;
   const endIndex = startIndex + itemsPerPage;
   const paginatedConferences = filteredConferences.slice(startIndex, endIndex);

   // Reset page to 1 if current page is higher than total pages
   if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
   }

   const handleAddConference = () => {
      setEditingConference(null);
      setShowForm(true);
   };

   const handleEditConference = (conference) => {
      setEditingConference(conference);
      setShowForm(true);
   };

   const handleDeleteConference = (conference) => {
      setModalConfig({
         isOpen: true,
         title: "Supprimer la conférence",
         message: `Êtes-vous sûr de vouloir supprimer la conférence "${conference.title}" ? Cette action est irréversible.`,
         type: "delete",
         confirmText: "Supprimer",
         cancelText: "Annuler",
         onConfirm: async () => {
            try {
               setLoading(true);

               if (useApi) {
                  await conferenceService.deleteConference(conference.id);
                  // Recharger les données depuis l'API
                  const response = await conferenceService.getAllConferences();
                  setConferences(response.data || []);
               } else {
                  // Fallback aux données mock
                  setConferences((prev) =>
                     prev.filter((c) => c.id !== conference.id)
                  );
               }

               setModalConfig({
                  isOpen: true,
                  title: "Succès",
                  message: `La conférence "${conference.title}" a été supprimée avec succès.`,
                  type: "success",
                  confirmText: "OK",
                  cancelText: "",
                  onConfirm: () => {},
               });
            } catch (error) {
               console.error("Error deleting conference:", error);
               setModalConfig({
                  isOpen: true,
                  title: "Erreur",
                  message: `Erreur lors de la suppression de la conférence: ${error.message}`,
                  type: "error",
                  confirmText: "OK",
                  cancelText: "",
                  onConfirm: () => {},
               });
            } finally {
               setLoading(false);
            }
         },
      });
   };

   const handleConferenceAction = (action, conference) => {
      switch (action) {
         case "edit":
            handleEditConference(conference);
            break;
         case "delete":
            handleDeleteConference(conference);
            break;
         default:
            console.log(`Action ${action} non implémentée`);
      }
   };

   const handleFormSubmit = async (conferenceData) => {
      try {
         setLoading(true);

         if (editingConference) {
            // Mode édition
            if (useApi) {
               await conferenceService.updateConference(
                  editingConference.id,
                  conferenceData
               );
               // Recharger les données depuis l'API
               const response = await conferenceService.getAllConferences();
               setConferences(response.data || []);
            } else {
               // Fallback aux données mock
               setConferences((prev) =>
                  prev.map((c) =>
                     c.id === editingConference.id ? conferenceData : c
                  )
               );
            }
            setModalConfig({
               isOpen: true,
               title: "Succès",
               message: `La conférence "${conferenceData.title}" a été modifiée avec succès.`,
               type: "success",
               confirmText: "OK",
               cancelText: "",
               onConfirm: () => {},
            });
         } else {
            // Mode création
            if (useApi) {
               await conferenceService.createConference(conferenceData);
               // Recharger les données depuis l'API
               const response = await conferenceService.getAllConferences();
               setConferences(response.data || []);
            } else {
               // Fallback aux données mock
               setConferences((prev) => [...prev, conferenceData]);
            }
            setModalConfig({
               isOpen: true,
               title: "Succès",
               message: `La conférence "${conferenceData.title}" a été créée avec succès.`,
               type: "success",
               confirmText: "OK",
               cancelText: "",
               onConfirm: () => {},
            });
         }
      } catch (error) {
         console.error("Error submitting conference:", error);
         setModalConfig({
            isOpen: true,
            title: "Erreur",
            message: `Erreur lors de la ${
               editingConference ? "modification" : "création"
            } de la conférence: ${error.message}`,
            type: "error",
            confirmText: "OK",
            cancelText: "",
            onConfirm: () => {},
         });
      } finally {
         setLoading(false);
         setShowForm(false);
         setEditingConference(null);
      }
   };

   const handleFormCancel = () => {
      setShowForm(false);
      setEditingConference(null);
   };

   const handlePageChange = (page) => {
      setCurrentPage(page);
   };

   const handleSearchChange = (newSearchTerm) => {
      setSearchTerm(newSearchTerm);
      setCurrentPage(1); // Reset pagination when searching
   };

   if (loading) {
      return <Loading text="Chargement des conférences..." />;
   }

   if (showForm) {
      return (
         <ConferenceForm
            conference={editingConference}
            mode={editingConference ? "edit" : "create"}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
            loading={loading}
         />
      );
   }

   return (
      <div className="admin-conferences-page">
         <div className="admin-conferences-header">
            <h1>Administration - Gestion des Conférences</h1>
            <p className="subtitle">
               Gérez les conférences : création, modification et suppression
               {!useApi && (
                  <span style={{ color: "#e74c3c" }}> (Mode hors ligne)</span>
               )}
            </p>
         </div>

         {error && !useApi && (
            <div
               style={{
                  backgroundColor: "#fff3cd",
                  color: "#856404",
                  padding: "0.75rem",
                  marginBottom: "1rem",
                  borderRadius: "4px",
                  border: "1px solid #ffeaa7",
               }}>
               ⚠️ Serveur API non disponible - Utilisation des données de
               démonstration
            </div>
         )}

         <div className="admin-conferences-actions">
            <Button variant="success" onClick={handleAddConference}>
               Nouvelle conférence
            </Button>
            <div className="admin-conferences-controls">
               <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={handleSearchChange}
                  placeholder="Rechercher une conférence par titre, description ou ville..."
               />
            </div>
         </div>

         <div className="admin-conferences-content">
            <Rows
               data={paginatedConferences}
               type="conferences"
               onAction={handleConferenceAction}
               emptyMessage="Aucune conférence trouvée"
            />

            <Pagination
               currentPage={currentPage}
               totalPages={totalPages}
               onPageChange={handlePageChange}
               itemsPerPage={itemsPerPage}
               totalItems={filteredConferences.length}
            />
         </div>

         <Modal
            isOpen={modalConfig.isOpen}
            onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
            onConfirm={modalConfig.onConfirm}
            title={modalConfig.title}
            message={modalConfig.message}
            type={modalConfig.type}
            confirmText={modalConfig.confirmText}
            cancelText={modalConfig.cancelText}
         />
      </div>
   );
};

export default AdminConferencesPage;
