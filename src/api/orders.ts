import apiClient from './apiService';

// Types
export interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  order_number: string;
  status: 'pending_payment' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping_cost: number;
  total: number;
  shipping_address: Record<string, any>;
  billing_address: Record<string, any>;
  shipping_method: string;
  payment_method: string;
  transaction_id?: string;
  tracking_number?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderReturn {
  id: string;
  return_number: string;
  order_id: string;
  status: string;
  items: any[];
  reason: string;
  description: string;
  created_at: string;
}

export interface ApiResponse<T> {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results?: T[];
  data?: T;
  message?: string;
  status?: string;
  detail?: string;
}

// Orders API
export const orderAPI = {
  // Create order from cart
  createOrder: async (orderData: {
    cart_id: string;
    shipping_address: Record<string, any>;
    billing_address?: Record<string, any>;
    shipping_method: string;
    payment_method: string;
    notes?: string;
  }) => {
    try {
      const response = await apiClient.post(
        '/orders/orders/',
        orderData
      );
      return {
        success: true,
        message: 'Order created successfully',
        data: response.data,
      };
    } catch (error: any) {
      const errorDetail = error.response?.data?.detail || 
                         error.response?.data?.shipping_address?.[0] ||
                         'Failed to create order';
      return {
        success: false,
        error: errorDetail,
        data: null,
      };
    }
  },

  // Process payment
  processPayment: async (orderId: string, paymentData: {
    payment_method: string;
    card_token?: string;
    billing_name?: string;
  }) => {
    try {
      const response = await apiClient.post(
        `/orders/orders/${orderId}/pay/`,
        paymentData
      );
      return {
        success: true,
        message: 'Payment processed successfully',
        data: response.data,
      };
    } catch (error: any) {
      const errorDetail = error.response?.data?.detail || 
                         error.response?.data?.card_token?.[0] ||
                         'Payment failed';
      return {
        success: false,
        error: errorDetail,
        data: null,
      };
    }
  },

  // Get user's orders
  getOrders: async (params?: any) => {
    try {
      const response = await apiClient.get<ApiResponse<Order>>(
        '/orders/orders/',
        { params }
      );
      return {
        success: true,
        data: response.data.results || [],
        count: response.data.count || 0,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to fetch orders',
        data: [],
        count: 0,
      };
    }
  },

  // Get order detail
  getOrderDetail: async (orderId: string) => {
    try {
      const response = await apiClient.get<ApiResponse<Order>>(
        `/orders/orders/${orderId}/`
      );
      return {
        success: true,
        data: response.data.data || response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Order not found',
        data: null,
      };
    }
  },

  // Return order items
  returnOrder: async (orderId: string, returnData: {
    items: string[];
    reason: string;
    description: string;
  }) => {
    try {
      const response = await apiClient.post(
        `/orders/orders/${orderId}/return_order/`,
        returnData
      );
      return {
        success: true,
        message: 'Return request submitted',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to process return',
        data: null,
      };
    }
  },
};

export default orderAPI;
