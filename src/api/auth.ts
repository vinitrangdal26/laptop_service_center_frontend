import apiClient, { storeTokens, clearTokens } from './apiService';

// ====== TYPES ======

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface GoogleLoginRequest {
  token: string;
}

export interface ChangePasswordRequest {
  old_password: string;
  new_password: string;
  new_password_confirm: string;
}

export interface TokenResponse {
  access: string;
  refresh: string;
}

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_staff: boolean;
  date_joined: string;
}

export interface CustomerProfile {
  id: string;
  user_id: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  preferred_contact: string;
}

export interface TechnicianProfile {
  id: string;
  user_id: string;
  specializations: string[];
  experience_years: number;
  certification: string;
  hourly_rate: number;
  available_hours: string;
  rating: number;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: string;
}

// ====== UTILITY FUNCTIONS ======

const extractErrorMessage = (error: any): string => {
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  }
  if (error.response?.data?.non_field_errors?.[0]) {
    return error.response.data.non_field_errors[0];
  }
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.message) {
    return error.message;
  }
  return 'An error occurred';
};

// ====== AUTHENTICATION API ======

export const authAPI = {
  // Register
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/users/register/', data);
      return {
        success: true,
        message: 'Registration successful',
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

  // Login endpoint
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/users/login/', credentials);
      
      if (response.data.access && response.data.refresh) {
        storeTokens({
          access: response.data.access,
          refresh: response.data.refresh,
        });
      }
      
      return {
        success: true,
        message: 'Login successful',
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

  // Google Login
  googleLogin: async (token: string): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/users/google-login/', { token });
      
      if (response.data.access && response.data.refresh) {
        storeTokens({
          access: response.data.access,
          refresh: response.data.refresh,
        });
      }
      
      return {
        success: true,
        message: 'Google login successful',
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

  // Logout
  logout: async (): Promise<AuthResponse> => {
    try {
      await apiClient.post('/users/logout/', {});
      clearTokens();
      return {
        success: true,
        message: 'Logout successful',
      };
    } catch (error: any) {
      clearTokens();
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },

  // Refresh Token
  refreshToken: async (): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/users/token/refresh/', {});
      
      if (response.data.access) {
        const stored = localStorage.getItem('auth_tokens');
        const tokens = stored ? JSON.parse(stored) : {};
        storeTokens({
          access: response.data.access,
          refresh: tokens.refresh || response.data.refresh,
        });
      }
      
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      clearTokens();
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },

  // Get Current User
  getCurrentUser: async (): Promise<AuthResponse> => {
    try {
      const response = await apiClient.get('/users/me/');
      return {
        success: true,
        data: { user: response.data },
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },

  // Update User Profile
  updateProfile: async (data: Partial<User>): Promise<AuthResponse> => {
    try {
      const response = await apiClient.put('/users/me/', data);
      return {
        success: true,
        message: 'Profile updated successfully',
        data: { user: response.data },
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },

  // Change Password
  changePassword: async (data: ChangePasswordRequest): Promise<AuthResponse> => {
    try {
      await apiClient.post('/users/me/change-password/', data);
      return {
        success: true,
        message: 'Password changed successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },

  // Get Customer Profile
  getCustomerProfile: async (): Promise<AuthResponse> => {
    try {
      const response = await apiClient.get('/users/me/customer-profile/');
      return {
        success: true,
        data: { profile: response.data },
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },

  // Get Technician Profile
  getTechnicianProfile: async (): Promise<AuthResponse> => {
    try {
      const response = await apiClient.get('/users/me/technician-profile/');
      return {
        success: true,
        data: { profile: response.data },
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error),
      };
    }
  },
};
