// Central API exports
export { default as apiClient, storeTokens, getStoredTokens, clearTokens, getAccessToken } from './apiService';
export { authAPI } from './auth';

// Catalog APIs
export { productAPI } from './products';

// Service APIs
export { serviceAPI } from './services';

// Order & Transaction APIs
export { tradeInAPI } from './tradeIn';

// Contact & Communication APIs
export { contactAPI, newsletterAPI } from './contact';

// Re-export types (selective to avoid conflicts)
export type { Product, ProductDetail, ProductListParams } from './products';
export type { Service, BookingRequest, ServiceListParams } from './services';
export type { TradeInQuoteRequest, TradeInQuoteResponse } from './tradeIn';
export type { ContactInquiry, NewsletterSubscription } from './contact';
export type { User, LoginRequest, RegisterRequest, AuthResponse } from './auth';
