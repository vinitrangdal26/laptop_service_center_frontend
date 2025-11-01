// Mock API endpoints for authentication
// In a real application, these would be actual API calls to your backend

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Mock users database (in real app, this would be in your backend)
const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    createdAt: new Date().toISOString()
  }
];

// Mock API functions
export const authAPI = {
  // Login endpoint
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation - accept any email/password for demo
    if (credentials.email && credentials.password) {
      const user: User = {
        id: Date.now().toString(),
        name: credentials.email.split('@')[0],
        email: credentials.email,
        createdAt: new Date().toISOString()
      };
      
      return {
        user,
        token: `mock-token-${Date.now()}`
      };
    }
    
    throw new Error('Invalid credentials');
  },

  // Register endpoint
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation
    if (userData.name && userData.email && userData.password) {
      const user: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        createdAt: new Date().toISOString()
      };
      
      return {
        user,
        token: `mock-token-${Date.now()}`
      };
    }
    
    throw new Error('Registration failed');
  },

  // Verify token endpoint
  verifyToken: async (token: string): Promise<User> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (token && token.startsWith('mock-token-')) {
      // In a real app, you'd decode the JWT and verify it
      return {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date().toISOString()
      };
    }
    
    throw new Error('Invalid token');
  },

  // Logout endpoint
  logout: async (token: string): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real app, you'd invalidate the token on the server
    console.log('User logged out:', token);
  },

  // Forgot password endpoint
  forgotPassword: async (email: string): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email) {
      console.log('Password reset email sent to:', email);
    } else {
      throw new Error('Email is required');
    }
  },

  // Reset password endpoint
  resetPassword: async (token: string, newPassword: string): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (token && newPassword) {
      console.log('Password reset successful');
    } else {
      throw new Error('Invalid token or password');
    }
  }
};

// Service booking API endpoints
export const serviceAPI = {
  // Book service endpoint
  bookService: async (serviceData: any, token: string): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (token && token.startsWith('mock-token-')) {
      return {
        id: Date.now().toString(),
        status: 'confirmed',
        message: 'Service booked successfully'
      };
    }
    
    throw new Error('Authentication required');
  },

  // Get user services endpoint
  getUserServices: async (token: string): Promise<any[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (token && token.startsWith('mock-token-')) {
      return [
        {
          id: '1',
          service: 'Laptop Repair',
          status: 'completed',
          date: '2024-01-15'
        }
      ];
    }
    
    throw new Error('Authentication required');
  }
};

// Product purchase API endpoints
export const productAPI = {
  // Purchase product endpoint
  purchaseProduct: async (productData: any, token: string): Promise<any> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (token && token.startsWith('mock-token-')) {
      return {
        id: Date.now().toString(),
        status: 'processing',
        message: 'Purchase successful'
      };
    }
    
    throw new Error('Authentication required');
  },

  // Get user orders endpoint
  getUserOrders: async (token: string): Promise<any[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (token && token.startsWith('mock-token-')) {
      return [
        {
          id: '1',
          product: 'Refurbished Laptop',
          status: 'shipped',
          date: '2024-01-10'
        }
      ];
    }
    
    throw new Error('Authentication required');
  }
};
