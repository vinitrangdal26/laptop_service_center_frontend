import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT || '30000');
const TOKEN_STORAGE_KEY = import.meta.env.VITE_TOKEN_STORAGE_KEY || 'auth_tokens';
const TOKEN_EXPIRY_BUFFER = parseInt(import.meta.env.VITE_TOKEN_EXPIRY_BUFFER || '60000');

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const tokens = getStoredTokens();
    if (tokens?.access) {
      config.headers.Authorization = `Bearer ${tokens.access}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const tokens = getStoredTokens();
        if (tokens?.refresh) {
          const response = await axios.post(
            `${API_BASE_URL}${import.meta.env.VITE_AUTH_REFRESH_TOKEN || '/token/refresh/'}`,
            { refresh: tokens.refresh }
          );

          const newTokens = {
            access: response.data.access,
            refresh: tokens.refresh,
          };

          storeTokens(newTokens);

          // Retry original request with new token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newTokens.access}`;
          }
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        clearTokens();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Token Management Functions
export const storeTokens = (tokens: { access: string; refresh: string }) => {
  localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens));
};

export const getStoredTokens = (): { access: string; refresh: string } | null => {
  const tokens = localStorage.getItem(TOKEN_STORAGE_KEY);
  return tokens ? JSON.parse(tokens) : null;
};

export const clearTokens = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

export const getAccessToken = (): string | null => {
  const tokens = getStoredTokens();
  return tokens?.access || null;
};

// Authentication API Calls
export const authAPI = {
  // Register
  register: (data: {
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
  }) => {
    return apiClient.post(
      import.meta.env.VITE_AUTH_REGISTER || '/register/',
      data
    );
  },

  // Login
  login: (data: { email: string; password: string }) => {
    return apiClient.post(
      import.meta.env.VITE_AUTH_LOGIN || '/login/',
      data
    );
  },

  // Google Login
  googleLogin: (data: { id_token: string }) => {
    return apiClient.post(
      import.meta.env.VITE_AUTH_GOOGLE_LOGIN || '/google-login/',
      data
    );
  },

  // Logout
  logout: (refreshToken: string) => {
    return apiClient.post(
      import.meta.env.VITE_AUTH_LOGOUT || '/logout/',
      { refresh_token: refreshToken }
    );
  },

  // Refresh Token
  refreshToken: (refreshToken: string) => {
    return apiClient.post(
      import.meta.env.VITE_AUTH_REFRESH_TOKEN || '/token/refresh/',
      { refresh: refreshToken }
    );
  },
};

// Profile API Calls
export const profileAPI = {
  // Get Profile
  getProfile: () => {
    return apiClient.get(import.meta.env.VITE_PROFILE_ME || '/me/');
  },

  // Update Profile
  updateProfile: (data: any) => {
    return apiClient.put(
      import.meta.env.VITE_PROFILE_ME || '/me/',
      data
    );
  },

  // Change Password
  changePassword: (data: {
    old_password: string;
    new_password: string;
    confirm_password: string;
  }) => {
    return apiClient.post(
      import.meta.env.VITE_PROFILE_CHANGE_PASSWORD || '/me/change-password/',
      data
    );
  },

  // Get Customer Profile
  getCustomerProfile: () => {
    return apiClient.get(
      import.meta.env.VITE_PROFILE_CUSTOMER || '/me/customer-profile/'
    );
  },

  // Update Customer Profile
  updateCustomerProfile: (data: any) => {
    return apiClient.put(
      import.meta.env.VITE_PROFILE_CUSTOMER || '/me/customer-profile/',
      data
    );
  },

  // Get Technician Profile
  getTechnicianProfile: () => {
    return apiClient.get(
      import.meta.env.VITE_PROFILE_TECHNICIAN || '/me/technician-profile/'
    );
  },

  // Update Technician Profile
  updateTechnicianProfile: (data: any) => {
    return apiClient.put(
      import.meta.env.VITE_PROFILE_TECHNICIAN || '/me/technician-profile/',
      data
    );
  },
};

// User Management API Calls
export const userAPI = {
  // Get Users List
  getUsers: (params?: any) => {
    return apiClient.get(
      import.meta.env.VITE_USERS_LIST || '/users/',
      { params }
    );
  },

  // Get User Detail
  getUserDetail: (userId: string) => {
    return apiClient.get(
      `${import.meta.env.VITE_USERS_DETAIL || '/users/'}${userId}/`
    );
  },

  // Update User
  updateUser: (userId: string, data: any) => {
    return apiClient.put(
      `${import.meta.env.VITE_USERS_DETAIL || '/users/'}${userId}/`,
      data
    );
  },

  // Delete User
  deleteUser: (userId: string) => {
    return apiClient.delete(
      `${import.meta.env.VITE_USERS_DETAIL || '/users/'}${userId}/`
    );
  },

  // Assign Role
  assignRole: (data: { user_id: string; role: string; reason?: string }) => {
    return apiClient.post(
      import.meta.env.VITE_USERS_ASSIGN_ROLE || '/assign-role/',
      data
    );
  },
};

// Audit API Calls
export const auditAPI = {
  // Get Audit Logs
  getAuditLogs: (params?: any) => {
    return apiClient.get(
      import.meta.env.VITE_AUDIT_LOGS || '/audit-logs/',
      { params }
    );
  },

  // Get User Stats
  getUserStats: () => {
    return apiClient.get(
      import.meta.env.VITE_USER_STATS || '/stats/'
    );
  },
};

// Health Check
export const healthAPI = {
  checkHealth: () => {
    return apiClient.get(
      import.meta.env.VITE_HEALTH_CHECK || '/health/'
    );
  },
};

export default apiClient;
