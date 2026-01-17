import apiClient from './apiService';

// Types
export interface CartItem {
  id: string;
  product_id: string;
  product_name: string;
  price: number;
  quantity: number;
  subtotal: number;
  image?: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  item_count: number;
  updated_at: string;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
  status?: string;
  detail?: string;
}

// Cart API
export const cartAPI = {
  // Get cart
  getCart: async () => {
    try {
      const response = await apiClient.get<ApiResponse<Cart>>(
        '/catalog/cart/'
      );
      return {
        success: true,
        data: response.data.data || response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to fetch cart',
        data: null,
      };
    }
  },

  // Add item to cart
  addItem: async (productId: string, quantity: number = 1) => {
    try {
      const response = await apiClient.post(
        '/catalog/cart/',
        {
          product_id: productId,
          quantity,
        }
      );
      return {
        success: true,
        message: 'Item added to cart',
        data: response.data,
      };
    } catch (error: any) {
      const errorMsg = error.response?.data?.detail || 
                       error.response?.data?.product_id?.[0] ||
                       'Failed to add item to cart';
      return {
        success: false,
        error: errorMsg,
        data: null,
      };
    }
  },

  // Update cart item
  updateItem: async (itemId: string, quantity: number) => {
    try {
      const response = await apiClient.post(
        '/catalog/cart/update_item/',
        {
          item_id: itemId,
          quantity,
        }
      );
      return {
        success: true,
        message: 'Item updated',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to update item',
        data: null,
      };
    }
  },

  // Remove item from cart
  removeItem: async (itemId: string) => {
    try {
      await apiClient.delete(
        '/catalog/cart/remove_item/',
        {
          data: { item_id: itemId },
        }
      );
      return {
        success: true,
        message: 'Item removed from cart',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to remove item',
      };
    }
  },

  // Clear cart
  clearCart: async () => {
    try {
      await apiClient.post('/catalog/cart/clear/');
      return {
        success: true,
        message: 'Cart cleared',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to clear cart',
      };
    }
  },
};

export default cartAPI;
