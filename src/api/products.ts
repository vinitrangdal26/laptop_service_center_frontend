import apiClient from './apiService';

// ====== TYPES ======

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  image: string;
  images?: string[];
  specs: Record<string, any>;
  stock: number;
  rating: number;
  reviews_count: number;
  condition: 'new' | 'refurbished' | 'open_box';
}

export interface ProductDetail extends Product {
  detailed_description: string;
  warranty_months: number;
  included_items: string[];
  sku: string;
}

export interface ProductListParams {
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
  if (error.message) {
    return error.message;
  }
  return 'Failed to fetch products';
};

// ====== PRODUCT API ======

export const productAPI = {
  // Get all products - GET /api/catalog/products/
  getProducts: async (params?: ProductListParams) => {
    try {
      const response = await apiClient.get('/catalog/products/', { params });
      return {
        success: true,
        data: response.data.results || response.data || [],
        count: response.data.count || 0,
        next: response.data.next,
        previous: response.data.previous,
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

  // Get product detail - GET /api/catalog/products/{id}/
  getProductDetail: async (productId: string) => {
    try {
      const response = await apiClient.get(`/catalog/products/${productId}/`);
      return {
        success: true,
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

export default productAPI;
