import axios from 'axios';
import { mockAddressResponse, mockQualificationResponse, mockLeadCreationResponse } from './mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_TIMEOUT = 30000; // 30 seconds

// DEMO MODE - Set to true to use mock data instead of real API
const DEMO_MODE = true; // Change to false when backend is ready

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle network errors
    if (!error.response) {
      return Promise.reject({
        success: false,
        error: 'Network error. Please check your internet connection and try again.',
        error_code: 'NETWORK_ERROR',
      });
    }

    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        success: false,
        error: 'Connection timeout. Please try again.',
        error_code: 'TIMEOUT_ERROR',
      });
    }

    // Return the error response data
    return Promise.reject(error.response.data);
  }
);

// API Methods
export const addressAPI = {
  /**
   * Resolve address to get location details
   * @param {string} address - The address string
   * @param {string} googlePlaceId - Optional Google Place ID
   * @returns {Promise}
   */
  resolve: async (address, googlePlaceId = null) => {
    // Use mock data in demo mode
    if (DEMO_MODE) {
      return mockAddressResponse(address);
    }
    
    const response = await apiClient.post('/address/resolve', {
      address,
      google_place_id: googlePlaceId,
    });
    return response.data;
  },
};

export const qualificationAPI = {
  /**
   * Qualify address for service availability
   * @param {string} locationId - The location ID from address resolution
   * @returns {Promise}
   */
  qualify: async (locationId) => {
    // Use mock data in demo mode
    if (DEMO_MODE) {
      return mockQualificationResponse(locationId);
    }
    
    const response = await apiClient.post('/qualify', {
      location_id: locationId,
    });
    return response.data;
  },
};

export const leadAPI = {
  /**
   * Create lead in Splynx
   * @param {Object} leadData - Lead data object
   * @returns {Promise}
   */
  create: async (leadData) => {
    // Use mock data in demo mode
    if (DEMO_MODE) {
      return mockLeadCreationResponse(leadData);
    }
    
    const response = await apiClient.post('/lead/create', leadData);
    return response.data;
  },
};

export default apiClient;
