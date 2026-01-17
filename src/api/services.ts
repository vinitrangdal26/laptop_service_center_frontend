import apiClient from './apiService';

// ====== TYPES ======

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image?: string;
  rating?: number;
  reviews_count?: number;
}

export interface BookingRequest {
  service_id: string;
  preferred_date: string;
  preferred_time?: string;
  laptop_brand: string;
  laptop_model: string;
  issue_description: string;
  name: string;
  email: string;
  phone: string;
}

export interface ServiceListParams {
  page?: number;
  page_size?: number;
}

// ====== UTILITY FUNCTIONS ======

const extractErrorMessage = (error: any): string => {
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.response?.data?.preferred_date?.[0]) {
    return error.response.data.preferred_date[0];
  }
  if (error.message) {
    return error.message;
  }
  return 'An error occurred';
};

// ====== SERVICE API ======

export const serviceAPI = {
  // Get all services - GET /api/services/services/
  getServices: async (params?: ServiceListParams) => {
    try {
      const response = await apiClient.get('/services/services/', { params });
      return {
        success: true,
        data: response.data.results || response.data || [],
        count: response.data.count || 0,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
        data: [],
        count: 0,
      };
    }
  },

  // Book a service - POST /api/services/book/
  bookService: async (bookingData: BookingRequest) => {
    try {
      const response = await apiClient.post('/services/book/', bookingData);
      return {
        success: true,
        message: 'Service booked successfully',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
        data: null,
      };
    }
  },
};

export default serviceAPI;
