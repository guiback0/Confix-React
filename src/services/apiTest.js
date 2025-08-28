// Simple API connectivity test
import conferenceService from './conferenceService';
import userService from './userService';

const apiTest = {
  async testConnection() {
    console.log('🔍 Testing API connection...');
    
    try {
      // Test conferences endpoint
      console.log('Testing conferences endpoint...');
      const conferences = await conferenceService.getAllConferences();
      console.log('✅ Conferences API working:', conferences.data?.length || 0, 'conferences found');
    } catch (error) {
      console.error('❌ Conferences API error:', error.message);
    }

    try {
      // Test users endpoint
      console.log('Testing users endpoint...');
      const users = await userService.getAllUsers();
      console.log('✅ Users API working:', users.data?.length || 0, 'users found');
    } catch (error) {
      console.error('❌ Users API error:', error.message);
    }
  },

  async testConferenceById(id = '1') {
    try {
      console.log(`Testing conference detail for ID: ${id}`);
      const conference = await conferenceService.getConferenceById(id);
      console.log('✅ Conference detail API working:', conference.data?.title || 'No title');
    } catch (error) {
      console.error('❌ Conference detail API error:', error.message);
    }
  }
};

// Export for console testing
window.apiTest = apiTest;

export default apiTest;