import apiClient from './apiClient';

const userService = {
  // Get all users
  async getAllUsers() {
    try {
      const response = await apiClient.get('/users');
      return {
        success: true,
        data: response.data.User || response.data || [],
        message: 'Utilisateurs récupérés avec succès'
      };
    } catch (error) {
      console.error('Error fetching users:', error);
      const fetchError = new Error(error.message || 'Erreur lors de la récupération des utilisateurs');
      fetchError.success = false;
      fetchError.data = null;
      throw fetchError;
    }
  },

  // Update user role/type (Admin only)
  async updateUserRole(userId, newRole) {
    // Note: This endpoint is not implemented in the current API version
    // This is a mock implementation for demonstration purposes
    console.warn('API endpoint /usertype is not available. Using mock implementation.');
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // For demo purposes, we'll throw an error to indicate the feature is not available
      const error = new Error('La modification des rôles utilisateur n\'est pas disponible dans cette version de l\'API. Fonctionnalité en mode démonstration uniquement.');
      error.success = false;
      error.data = null;
      error.isApiNotAvailable = true;
      throw error;
      
    } catch (error) {
      console.error('Error updating user role:', error);
      throw error;
    }
  },

  // Delete user (Admin only)
  async deleteUser(userId) {
    try {
      const response = await apiClient.delete('/user', {
        params: { id: userId }
      });
      return {
        success: true,
        data: { id: response.data.id },
        message: 'Utilisateur supprimé avec succès'
      };
    } catch (error) {
      console.error('Error deleting user:', error);
      const deleteError = new Error(error.message || 'Erreur lors de la suppression de l\'utilisateur');
      deleteError.success = false;
      deleteError.data = null;
      throw deleteError;
    }
  },

  // Change user password (User must be authenticated)
  async changePassword(oldPassword, newPassword) {
    try {
      const response = await apiClient.patch('/userpassword', {
        oldPassword,
        password: newPassword
      });
      return {
        success: true,
        data: response.data.user || response.data,
        message: 'Mot de passe changé avec succès'
      };
    } catch (error) {
      console.error('Error changing password:', error);
      const passwordError = new Error(error.message || 'Erreur lors du changement de mot de passe');
      passwordError.success = false;
      passwordError.data = null;
      throw passwordError;
    }
  },

  // Promote user to admin
  async promoteToAdmin(userId) {
    return this.updateUserRole(userId, 'admin');
  },

  // Demote admin to user
  async demoteToUser(userId) {
    return this.updateUserRole(userId, 'user');
  }
};

export default userService;