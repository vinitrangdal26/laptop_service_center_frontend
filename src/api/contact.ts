import apiClient from './apiService';

// ====== TYPES ======

export interface ContactInquiry {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface NewsletterSubscription {
  email: string;
  name?: string;
}

// ====== UTILITY FUNCTIONS ======

const extractErrorMessage = (error: any): string => {
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.response?.data?.email?.[0]) {
    return error.response.data.email[0];
  }
  if (error.response?.data?.non_field_errors?.[0]) {
    return error.response.data.non_field_errors[0];
  }
  if (error.message) {
    return error.message;
  }
  return 'An error occurred';
};

// ====== CONTACT & NEWSLETTER API ======

export const contactAPI = {
  // Submit contact form - POST /api/orders/contact/
  submitContact: async (contactData: ContactInquiry) => {
    try {
      const response = await apiClient.post('/orders/contact/', contactData);
      return {
        success: true,
        message: 'Your message has been received. We will get back to you soon.',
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

export const newsletterAPI = {
  // Subscribe to newsletter - POST /api/orders/newsletter/
  subscribe: async (subscribeData: NewsletterSubscription) => {
    try {
      const response = await apiClient.post('/orders/newsletter/', subscribeData);
      return {
        success: true,
        message: 'Check your email for confirmation link',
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

  // Unsubscribe from newsletter
  unsubscribe: async (email: string) => {
    try {
      const response = await apiClient.post('/orders/newsletter/', { email });
      return {
        success: true,
        message: 'You have been unsubscribed',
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
