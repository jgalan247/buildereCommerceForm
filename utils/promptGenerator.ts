import { DeveloperFormData, CustomerFormData } from "@/types/ecommerce";

export function generateDeveloperPrompt(data: DeveloperFormData): string {
  const sections: string[] = [];

  // Header
  sections.push("# eCommerce Website Development Requirements\n");
  sections.push(`## Project: ${data.siteName}\n`);

  // Basic Configuration
  sections.push("## 1. Basic Configuration\n");
  sections.push(`- **Business Type:** ${data.businessType}`);
  sections.push(`- **Description:** ${data.businessDescription}`);
  sections.push(`- **Target Currency:** ${data.targetCurrency}`);
  if (data.multiCurrency) {
    sections.push("- **Multi-currency Support:** Yes");
  }
  sections.push("");

  // Payment Integration
  sections.push("## 2. Payment Integration\n");
  sections.push(`- **Provider:** ${data.paymentProvider}${data.customPaymentProvider ? ` (${data.customPaymentProvider})` : ""}`);
  if (data.paymentMethods.length > 0) {
    sections.push(`- **Payment Methods:** ${data.paymentMethods.join(", ")}`);
  }
  sections.push("");

  // Product Configuration
  sections.push("## 3. Product Configuration\n");
  if (data.productTypes.length > 0) {
    sections.push(`- **Product Types:** ${data.productTypes.join(", ")}`);
  }
  if (data.estimatedProductCount) {
    sections.push(`- **Estimated Product Count:** ${data.estimatedProductCount}`);
  }
  if (data.needProductVariations && data.variationTypes.length > 0) {
    sections.push(`- **Product Variations:** ${data.variationTypes.join(", ")}`);
  }
  sections.push(`- **Inventory Tracking:** ${data.needInventoryTracking ? "Required" : "Not required"}`);
  sections.push(`- **SKU Management:** ${data.needSKUManagement ? "Required" : "Not required"}`);
  sections.push("");

  // Shipping & Fulfillment
  if (data.shippingRequired !== "no") {
    sections.push("## 4. Shipping & Fulfillment\n");
    sections.push(`- **Shipping Required:** ${data.shippingRequired}`);
    if (data.shippingZones.length > 0) {
      sections.push(`- **Shipping Zones:** ${data.shippingZones.join(", ")}`);
    }
    if (data.shippingMethods.length > 0) {
      sections.push(`- **Shipping Methods:** ${data.shippingMethods.join(", ")}`);
    }
    sections.push(`- **Real-time Shipping Calculations:** ${data.realtimeShippingCalc ? "Yes" : "No"}`);
    sections.push("");
  }

  // Customer Experience
  sections.push("## 5. Customer Experience\n");
  sections.push(`- **Customer Accounts:** ${data.customerAccountsConfig}`);
  if (data.userProfileFeatures.length > 0) {
    sections.push(`- **User Profile Features:** ${data.userProfileFeatures.join(", ")}`);
  }
  if (data.socialLogin && data.socialLoginProviders.length > 0) {
    sections.push(`- **Social Login:** ${data.socialLoginProviders.join(", ")}`);
  }
  sections.push(`- **Shopping Cart:** ${data.shoppingCartType}`);

  const features: string[] = [];
  if (data.needWishlist) features.push("Wishlist");
  if (data.needProductSearch) features.push("Product Search");
  if (data.needProductFilters) features.push("Product Filters");
  if (data.needProductReviews) features.push("Reviews/Ratings");
  if (data.needRelatedProducts) features.push("Related Products");
  if (features.length > 0) {
    sections.push(`- **Features:** ${features.join(", ")}`);
  }
  sections.push("");

  // Order Management
  sections.push("## 6. Order Management\n");
  sections.push(`- **Order Status Tracking:** ${data.orderStatusTracking ? "Yes" : "No"}`);
  if (data.emailNotifications && data.notificationTypes.length > 0) {
    sections.push(`- **Email Notifications:** ${data.notificationTypes.join(", ")}`);
  }
  sections.push(`- **Invoice Generation:** ${data.invoiceGeneration ? "Yes" : "No"}`);
  sections.push(`- **Return/Refund Handling:** ${data.returnRefundHandling ? "Yes" : "No"}`);
  sections.push("");

  // Marketing & Sales
  const marketingFeatures: string[] = [];
  if (data.discountCodes) marketingFeatures.push("Discount Codes/Coupons");
  if (data.promotionalBanners) marketingFeatures.push("Promotional Banners");
  if (data.newsletterSignup) marketingFeatures.push("Newsletter Signup");
  if (data.abandonedCartRecovery) marketingFeatures.push("Abandoned Cart Recovery");
  if (marketingFeatures.length > 0) {
    sections.push("## 7. Marketing & Sales Features\n");
    sections.push(`- ${marketingFeatures.join("\n- ")}`);
    sections.push("");
  }

  // Tax & Legal
  sections.push("## 8. Tax & Legal\n");
  sections.push(`- **Tax Calculation:** ${data.taxCalculation}`);
  const legalFeatures: string[] = [];
  if (data.termsAndConditions) legalFeatures.push("Terms and Conditions");
  if (data.privacyPolicy) legalFeatures.push("Privacy Policy");
  if (data.gdprCompliance) legalFeatures.push("GDPR Compliance");
  if (data.cookieConsent) legalFeatures.push("Cookie Consent");
  if (data.ageVerification) legalFeatures.push(`Age Verification (${data.minimumAge || 18}+)`);
  if (legalFeatures.length > 0) {
    sections.push(`- **Required:** ${legalFeatures.join(", ")}`);
  }
  sections.push("");

  // Technical Stack
  sections.push("## 9. Technical Stack\n");
  sections.push("### Frontend");
  sections.push(`- **Framework:** ${data.frontendFramework}${data.customFrontendFramework ? ` (${data.customFrontendFramework})` : ""}`);
  sections.push(`- **Styling:** ${data.stylingApproach}${data.customStyling ? ` (${data.customStyling})` : ""}`);
  sections.push(`- **Mobile Responsiveness:** ${data.mobileResponsive}`);
  sections.push("\n### Backend");
  sections.push(`- **Technology:** ${data.backendTechnology}${data.customBackend ? ` (${data.customBackend})` : ""}`);
  sections.push(`- **Database:** ${data.database}${data.customDatabase ? ` (${data.customDatabase})` : ""}`);
  if (data.hostingPreference) {
    sections.push(`- **Hosting Preference:** ${data.hostingPreference}`);
  }
  sections.push("");

  // Admin Panel
  if (data.needAdminPanel) {
    sections.push("## 10. Admin Panel\n");
    if (data.adminFeatures.length > 0) {
      sections.push(`- **Features:** ${data.adminFeatures.join(", ")}`);
    }
    sections.push("");
  }

  // Additional Features
  const additionalFeatures: string[] = [];
  if (data.multiLanguage && data.languages.length > 0) {
    additionalFeatures.push(`Multi-language support: ${data.languages.join(", ")}`);
  }
  if (data.needBlog) additionalFeatures.push("Blog/Content Pages");
  if (data.needContactForm) additionalFeatures.push("Contact Form");
  if (data.needLiveChat) additionalFeatures.push("Live Chat Support");
  if (data.analyticsIntegration) {
    additionalFeatures.push(`Analytics Integration: ${data.analyticsProvider}`);
  }
  if (data.seoRequirements) additionalFeatures.push("SEO Optimization");

  if (additionalFeatures.length > 0) {
    sections.push("## 11. Additional Features\n");
    sections.push(`- ${additionalFeatures.join("\n- ")}`);
    sections.push("");
  }

  // Custom Requirements
  if (data.customRequirements.trim()) {
    sections.push("## 12. Custom Requirements\n");
    sections.push(data.customRequirements.trim());
    sections.push("");
  }

  // Implementation Instructions
  sections.push("---\n");
  sections.push("## Implementation Instructions\n");
  sections.push("Please build a fully functional eCommerce website based on the above requirements.");
  sections.push("Ensure the code is clean, well-documented, and follows best practices.");
  sections.push("Include necessary error handling, validation, and security measures.");
  sections.push("Make the application production-ready with proper testing and optimization.");

  return sections.join("\n");
}

export function generateCustomerPrompt(data: CustomerFormData): string {
  const sections: string[] = [];

  // Header
  sections.push("# eCommerce Website Requirements\n");
  sections.push(`## Business: ${data.businessName}\n`);

  // About the Business
  sections.push("## About the Business\n");
  sections.push(`**Type:** ${data.businessType}`);
  sections.push(`**Description:** ${data.businessDescription}`);
  sections.push("");

  // Products
  sections.push("## Products & Services\n");
  if (data.productTypes.length > 0) {
    sections.push(`**Selling:** ${data.productTypes.join(", ")}`);
  }
  if (data.estimatedProductCount) {
    sections.push(`**Quantity:** ${data.estimatedProductCount} products`);
  }
  if (data.needVariations) {
    sections.push("**Variations:** Products have different options (sizes, colors, etc.)");
  }
  sections.push("");

  // Payment
  sections.push("## Payment\n");
  sections.push(`**Preferred Provider:** ${data.preferredPaymentProvider}`);
  if (data.paymentMethods.length > 0) {
    sections.push(`**Accepted Methods:** ${data.paymentMethods.join(", ")}`);
  }
  sections.push("");

  // Shipping
  if (data.needShipping !== "no") {
    sections.push("## Shipping\n");
    sections.push(`**Shipping Needed:** ${data.needShipping === "yes" ? "Yes, for all products" : "For some products"}`);
    if (data.shippingRegions) {
      sections.push(`**Shipping To:** ${data.shippingRegions}`);
    }
    sections.push("");
  }

  // Features
  const requestedFeatures: string[] = [];
  if (data.needCustomerAccounts) requestedFeatures.push("Customer accounts with login");
  if (data.needWishlist) requestedFeatures.push("Wishlist/Favorites");
  if (data.needProductReviews) requestedFeatures.push("Product reviews and ratings");
  if (data.needDiscountCodes) requestedFeatures.push("Discount codes and coupons");
  if (data.needNewsletter) requestedFeatures.push("Newsletter signup");

  if (requestedFeatures.length > 0) {
    sections.push("## Requested Features\n");
    sections.push(`- ${requestedFeatures.join("\n- ")}`);
    sections.push("");
  }

  // Additional Information
  if (data.budget || data.timeline) {
    sections.push("## Project Details\n");
    if (data.budget) {
      sections.push(`**Budget:** ${data.budget}`);
    }
    if (data.timeline) {
      sections.push(`**Timeline:** ${data.timeline}`);
    }
    sections.push("");
  }

  // Additional Features
  if (data.additionalFeatures.trim()) {
    sections.push("## Additional Notes\n");
    sections.push(data.additionalFeatures.trim());
    sections.push("");
  }

  // Summary
  sections.push("---\n");
  sections.push("## Summary\n");
  sections.push(`Build a ${data.businessType.toLowerCase()} eCommerce website for ${data.businessName}.`);
  sections.push("The site should be user-friendly, mobile-responsive, and include all features mentioned above.");
  sections.push("Focus on creating a seamless shopping experience for customers.");

  return sections.join("\n");
}
