import apiClient from "./apiClient";

const conferenceService = {
   // Get all conferences
   async getAllConferences() {
      try {
         const response = await apiClient.get("/conferences");
         return {
            success: true,
            data: response.data.Conference || response.data || [],
            message: "Conférences récupérées avec succès",
         };
      } catch (error) {
         console.error("Error fetching conferences:", error);
         throw {
            success: false,
            message:
               error.message ||
               "Erreur lors de la récupération des conférences",
            data: null,
         };
      }
   },

   // Get conference by ID
   async getConferenceById(id) {
      try {
         const response = await apiClient.get(`/conference/${id}`);
         return {
            success: true,
            data: response.data.conference || response.data,
            message: "Conférence récupérée avec succès",
         };
      } catch (error) {
         console.error("Error fetching conference by ID:", error);
         throw {
            success: false,
            message:
               error.message ||
               "Erreur lors de la récupération de la conférence",
            data: null,
         };
      }
   },

   // Create new conference (Admin only)
   async createConference(conferenceData) {
      try {
         const response = await apiClient.post("/conference", {
            conference: conferenceData,
         });
         return {
            success: true,
            data: { id: response.data.id },
            message: "Conférence créée avec succès",
         };
      } catch (error) {
         console.error("Error creating conference:", error);
         throw {
            success: false,
            message:
               error.message || "Erreur lors de la création de la conférence",
            data: null,
         };
      }
   }, // Update conference (Admin only)
   async updateConference(id, conferenceData) {
      try {
         const response = await apiClient.patch(
            "/conference",
            {
               conference: conferenceData,
            },
            {
               params: { id },
            }
         );
         return {
            success: true,
            data: { id: response.data.id },
            message: "Conférence mise à jour avec succès",
         };
      } catch (error) {
         console.error("Error updating conference:", error);
         throw {
            success: false,
            message:
               error.message ||
               "Erreur lors de la mise à jour de la conférence",
            data: null,
         };
      }
   },

   // Delete conference (Admin only)
   async deleteConference(id) {
      try {
         const response = await apiClient.delete("/conference", {
            params: { id },
         });
         return {
            success: true,
            data: { id: response.data.id },
            message: "Conférence supprimée avec succès",
         };
      } catch (error) {
         console.error("Error deleting conference:", error);
         throw {
            success: false,
            message:
               error.message ||
               "Erreur lors de la suppression de la conférence",
            data: null,
         };
      }
   },
};

export default conferenceService;
