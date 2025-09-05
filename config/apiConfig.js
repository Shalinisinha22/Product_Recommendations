// API Configuration
export const API_CONFIG = {
  // Google Gemini API Configuration
  GEMINI_API_KEY: 'AIzaSyAVN1vZ6VryMzAoc7LC4ahLvjqxcGnH0wI', // Replace with your actual API key
  
  // Model Configuration
  GEMINI_MODEL: 'gemini-1.5-flash', // Available models: gemini-1.5-flash, gemini-1.5-pro, gemini-1.0-pro
  
  // API Endpoints (if using custom backend)
  ENDPOINTS: {
    RECOMMENDATIONS: '/api/recommendations',
    HEALTH_CHECK: '/api/health',
  },
  
  // Request Configuration
  REQUEST_TIMEOUT: 30000, // 30 seconds
  MAX_RETRIES: 3,
  
  // Fallback Configuration
  ENABLE_FALLBACK: true, // Enable fallback recommendations when AI fails
  MAX_FALLBACK_RESULTS: 3,
};

// Instructions for getting Gemini API Key:
// 1. Go to https://makersuite.google.com/app/apikey
// 2. Sign in with your Google account
// 3. Click "Create API Key"
// 4. Copy the generated key and replace 'YOUR_GEMINI_API_KEY_HERE' above
// 5. Keep your API key secure and never commit it to version control

export default API_CONFIG;
