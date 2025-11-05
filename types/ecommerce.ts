// Customer Form Types (Simplified)
export interface CustomerFormData {
  // Basic Info
  businessName: string;
  businessType: string;
  businessDescription: string;

  // Products
  productTypes: string[];
  estimatedProductCount: string;
  needVariations: boolean;

  // Payments
  preferredPaymentProvider: string;
  paymentMethods: string[];

  // Shipping
  needShipping: string;
  shippingRegions: string;

  // Features
  needCustomerAccounts: boolean;
  needProductReviews: boolean;
  needWishlist: boolean;
  needDiscountCodes: boolean;
  needNewsletter: boolean;

  // Additional
  additionalFeatures: string;
  budget: string;
  timeline: string;
}

// Developer Form Types (Technical)
export interface DeveloperFormData {
  // Basic Configuration
  siteName: string;
  businessType: string;
  businessDescription: string;
  targetCurrency: string;
  multiCurrency: boolean;

  // Payment Integration
  paymentProvider: string;
  customPaymentProvider?: string;
  paymentMethods: string[];

  // Product Configuration
  productTypes: string[];
  estimatedProductCount: string;
  needProductVariations: boolean;
  variationTypes: string[];
  needInventoryTracking: boolean;
  needSKUManagement: boolean;

  // Shipping & Fulfillment
  shippingRequired: string;
  shippingZones: string[];
  shippingMethods: string[];
  realtimeShippingCalc: boolean;

  // Customer Experience
  customerAccountsConfig: string;
  userProfileFeatures: string[];
  socialLogin: boolean;
  socialLoginProviders: string[];
  shoppingCartType: string;
  needWishlist: boolean;
  needProductSearch: boolean;
  needProductFilters: boolean;
  needProductReviews: boolean;
  needRelatedProducts: boolean;

  // Order Management
  orderStatusTracking: boolean;
  emailNotifications: boolean;
  notificationTypes: string[];
  invoiceGeneration: boolean;
  returnRefundHandling: boolean;

  // Marketing & Sales
  discountCodes: boolean;
  promotionalBanners: boolean;
  newsletterSignup: boolean;
  abandonedCartRecovery: boolean;

  // Tax & Legal
  taxCalculation: string;
  termsAndConditions: boolean;
  privacyPolicy: boolean;
  gdprCompliance: boolean;
  cookieConsent: boolean;
  ageVerification: boolean;
  minimumAge?: number;

  // Technical Preferences
  frontendFramework: string;
  customFrontendFramework?: string;
  stylingApproach: string;
  customStyling?: string;
  mobileResponsive: string;
  backendTechnology: string;
  customBackend?: string;
  database: string;
  customDatabase?: string;
  hostingPreference: string;

  // Admin Panel
  needAdminPanel: boolean;
  adminFeatures: string[];

  // Additional Features
  multiLanguage: boolean;
  languages: string[];
  needBlog: boolean;
  needContactForm: boolean;
  needLiveChat: boolean;
  analyticsIntegration: boolean;
  analyticsProvider: string;
  seoRequirements: boolean;

  // Custom Requirements
  customRequirements: string;
}
