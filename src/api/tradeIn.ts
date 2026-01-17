import apiClient from './apiService';

// ====== TYPES ======

export interface TradeInQuoteRequest {
  device_type: string;
  brand: string;
  model: string;
  condition: string;
  year?: number;
  specs?: Record<string, any>;
  details?: string;
}

export interface TradeInQuoteResponse {
  quote_id: string;
  estimated_value: number;
  valid_until: string;
}

// ====== UTILITY FUNCTIONS ======

const extractErrorMessage = (error: any): string => {
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.response?.data?.device_type?.[0]) {
    return error.response.data.device_type[0];
  }
  if (error.message) {
    return error.message;
  }
  return 'An error occurred';
};

// ====== TRADE-IN API ======

export const tradeInAPI = {
  // Get trade-in quote - POST /api/orders/trade-in-quote/
  getQuote: async (quoteData: TradeInQuoteRequest) => {
    try {
      const response = await apiClient.post('/orders/trade-in-quote/', quoteData);
      return {
        success: true,
        message: 'Quote generated successfully',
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

export default tradeInAPI;
