"use client";

import { useState } from "react";
import { DeveloperFormData } from "@/types/ecommerce";
import { generateDeveloperPrompt } from "@/utils/promptGenerator";

export default function DeveloperForm() {
  const [formData, setFormData] = useState<DeveloperFormData>({
    siteName: "",
    businessType: "",
    businessDescription: "",
    targetCurrency: "USD",
    multiCurrency: false,
    paymentProvider: "",
    paymentMethods: [],
    productTypes: [],
    estimatedProductCount: "",
    needProductVariations: false,
    variationTypes: [],
    needInventoryTracking: false,
    needSKUManagement: false,
    shippingRequired: "yes",
    shippingZones: [],
    shippingMethods: [],
    realtimeShippingCalc: false,
    customerAccountsConfig: "optional",
    userProfileFeatures: [],
    socialLogin: false,
    socialLoginProviders: [],
    shoppingCartType: "persistent",
    needWishlist: false,
    needProductSearch: true,
    needProductFilters: true,
    needProductReviews: false,
    needRelatedProducts: false,
    orderStatusTracking: true,
    emailNotifications: true,
    notificationTypes: [],
    invoiceGeneration: false,
    returnRefundHandling: false,
    discountCodes: false,
    promotionalBanners: false,
    newsletterSignup: false,
    abandonedCartRecovery: false,
    taxCalculation: "manual",
    termsAndConditions: true,
    privacyPolicy: true,
    gdprCompliance: false,
    cookieConsent: false,
    ageVerification: false,
    frontendFramework: "react",
    stylingApproach: "tailwind",
    mobileResponsive: "mobile-first",
    backendTechnology: "nodejs",
    database: "postgresql",
    hostingPreference: "",
    needAdminPanel: true,
    adminFeatures: [],
    multiLanguage: false,
    languages: [],
    needBlog: false,
    needContactForm: false,
    needLiveChat: false,
    analyticsIntegration: false,
    analyticsProvider: "",
    seoRequirements: true,
    customRequirements: "",
  });

  const [generatedPrompt, setGeneratedPrompt] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = generateDeveloperPrompt(formData);
    setGeneratedPrompt(prompt);
  };

  const handleCheckboxChange = (field: keyof DeveloperFormData, value: string) => {
    const currentValues = formData[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setFormData({ ...formData, [field]: newValues });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Developer Requirements Form</h2>
      <p className="text-gray-600 mb-8">Technical specification form for eCommerce development</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Configuration */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Basic Configuration</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Site/Business Name*</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.siteName}
                onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Business Type*</label>
              <input
                type="text"
                required
                placeholder="e.g., Fashion, Electronics, Food"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">Business Description*</label>
            <textarea
              required
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.businessDescription}
              onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-2">Target Currency</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.targetCurrency}
                onChange={(e) => setFormData({ ...formData, targetCurrency: e.target.value })}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="CAD">CAD</option>
                <option value="AUD">AUD</option>
                <option value="JPY">JPY</option>
              </select>
            </div>

            <div className="flex items-center mt-6">
              <input
                type="checkbox"
                id="multiCurrency"
                className="w-4 h-4 text-blue-600"
                checked={formData.multiCurrency}
                onChange={(e) => setFormData({ ...formData, multiCurrency: e.target.checked })}
              />
              <label htmlFor="multiCurrency" className="ml-2 text-sm">Multi-currency support</label>
            </div>
          </div>
        </section>

        {/* Payment Integration */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Payment Integration</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Payment Provider*</label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.paymentProvider}
              onChange={(e) => setFormData({ ...formData, paymentProvider: e.target.value })}
            >
              <option value="">Select a provider</option>
              <option value="stripe">Stripe</option>
              <option value="sumup">SumUp</option>
              <option value="citypay">CityPay</option>
              <option value="paypal">PayPal</option>
              <option value="square">Square</option>
              <option value="braintree">Braintree</option>
              <option value="custom">Custom/Other</option>
            </select>
          </div>

          {formData.paymentProvider === "custom" && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Custom Payment Provider</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.customPaymentProvider || ""}
                onChange={(e) => setFormData({ ...formData, customPaymentProvider: e.target.value })}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Payment Methods*</label>
            <div className="grid grid-cols-2 gap-2">
              {["Credit Card", "Debit Card", "PayPal", "Apple Pay", "Google Pay", "Bank Transfer"].map((method) => (
                <label key={method} className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600"
                    checked={formData.paymentMethods.includes(method)}
                    onChange={() => handleCheckboxChange("paymentMethods", method)}
                  />
                  <span className="ml-2 text-sm">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Product Configuration */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Product Configuration</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Product Types*</label>
            <div className="grid grid-cols-2 gap-2">
              {["Physical Products", "Digital Downloads", "Services", "Bookings/Appointments"].map((type) => (
                <label key={type} className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600"
                    checked={formData.productTypes.includes(type)}
                    onChange={() => handleCheckboxChange("productTypes", type)}
                  />
                  <span className="ml-2 text-sm">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Estimated Product Count</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.estimatedProductCount}
              onChange={(e) => setFormData({ ...formData, estimatedProductCount: e.target.value })}
            >
              <option value="">Select range</option>
              <option value="1-10">1-10 products</option>
              <option value="11-50">11-50 products</option>
              <option value="51-200">51-200 products</option>
              <option value="201-1000">201-1000 products</option>
              <option value="1000+">1000+ products</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needProductVariations}
                onChange={(e) => setFormData({ ...formData, needProductVariations: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Product Variations Needed</span>
            </label>

            {formData.needProductVariations && (
              <div className="ml-6 grid grid-cols-2 gap-2">
                {["Size", "Color", "Material", "Style"].map((variation) => (
                  <label key={variation} className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={formData.variationTypes.includes(variation)}
                      onChange={() => handleCheckboxChange("variationTypes", variation)}
                    />
                    <span className="ml-2 text-sm">{variation}</span>
                  </label>
                ))}
              </div>
            )}

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needInventoryTracking}
                onChange={(e) => setFormData({ ...formData, needInventoryTracking: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Inventory Tracking Required</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needSKUManagement}
                onChange={(e) => setFormData({ ...formData, needSKUManagement: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">SKU Management Needed</span>
            </label>
          </div>
        </section>

        {/* Shipping & Fulfillment */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Shipping & Fulfillment</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Shipping Required?</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.shippingRequired}
              onChange={(e) => setFormData({ ...formData, shippingRequired: e.target.value })}
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="mixed">Mixed (some products)</option>
            </select>
          </div>

          {formData.shippingRequired !== "no" && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Shipping Zones</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Domestic Only", "International", "North America", "Europe", "Asia", "Worldwide"].map((zone) => (
                    <label key={zone} className="flex items-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600"
                        checked={formData.shippingZones.includes(zone)}
                        onChange={() => handleCheckboxChange("shippingZones", zone)}
                      />
                      <span className="ml-2 text-sm">{zone}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Shipping Methods</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Standard", "Express", "Overnight", "In-Store Pickup"].map((method) => (
                    <label key={method} className="flex items-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600"
                        checked={formData.shippingMethods.includes(method)}
                        onChange={() => handleCheckboxChange("shippingMethods", method)}
                      />
                      <span className="ml-2 text-sm">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600"
                  checked={formData.realtimeShippingCalc}
                  onChange={(e) => setFormData({ ...formData, realtimeShippingCalc: e.target.checked })}
                />
                <span className="ml-2 text-sm font-medium">Real-time Shipping Calculations</span>
              </label>
            </>
          )}
        </section>

        {/* Customer Experience */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Customer Experience</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Customer Accounts</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.customerAccountsConfig}
              onChange={(e) => setFormData({ ...formData, customerAccountsConfig: e.target.value })}
            >
              <option value="mandatory">Mandatory</option>
              <option value="optional">Optional</option>
              <option value="guest-only">Guest Checkout Only</option>
            </select>
          </div>

          {formData.customerAccountsConfig !== "guest-only" && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">User Profile Features</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Order History", "Saved Addresses", "Wishlist", "Payment Methods", "Email Preferences"].map((feature) => (
                    <label key={feature} className="flex items-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600"
                        checked={formData.userProfileFeatures.includes(feature)}
                        onChange={() => handleCheckboxChange("userProfileFeatures", feature)}
                      />
                      <span className="ml-2 text-sm">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600"
                    checked={formData.socialLogin}
                    onChange={(e) => setFormData({ ...formData, socialLogin: e.target.checked })}
                  />
                  <span className="ml-2 text-sm font-medium">Social Login Options</span>
                </label>

                {formData.socialLogin && (
                  <div className="ml-6 grid grid-cols-2 gap-2">
                    {["Google", "Facebook", "Apple", "Twitter"].map((provider) => (
                      <label key={provider} className="flex items-center">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600"
                          checked={formData.socialLoginProviders.includes(provider)}
                          onChange={() => handleCheckboxChange("socialLoginProviders", provider)}
                        />
                        <span className="ml-2 text-sm">{provider}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Shopping Cart Type</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.shoppingCartType}
              onChange={(e) => setFormData({ ...formData, shoppingCartType: e.target.value })}
            >
              <option value="persistent">Persistent (saved across sessions)</option>
              <option value="session">Session-based only</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needWishlist}
                onChange={(e) => setFormData({ ...formData, needWishlist: e.target.checked })}
              />
              <span className="ml-2 text-sm">Wishlist/Favorites Functionality</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needProductSearch}
                onChange={(e) => setFormData({ ...formData, needProductSearch: e.target.checked })}
              />
              <span className="ml-2 text-sm">Product Search</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needProductFilters}
                onChange={(e) => setFormData({ ...formData, needProductFilters: e.target.checked })}
              />
              <span className="ml-2 text-sm">Product Filters</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needProductReviews}
                onChange={(e) => setFormData({ ...formData, needProductReviews: e.target.checked })}
              />
              <span className="ml-2 text-sm">Product Reviews/Ratings</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needRelatedProducts}
                onChange={(e) => setFormData({ ...formData, needRelatedProducts: e.target.checked })}
              />
              <span className="ml-2 text-sm">Related Products Suggestions</span>
            </label>
          </div>
        </section>

        {/* Order Management */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Order Management</h3>

          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.orderStatusTracking}
                onChange={(e) => setFormData({ ...formData, orderStatusTracking: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Order Status Tracking</span>
            </label>

            <div>
              <label className="flex items-center mb-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600"
                  checked={formData.emailNotifications}
                  onChange={(e) => setFormData({ ...formData, emailNotifications: e.target.checked })}
                />
                <span className="ml-2 text-sm font-medium">Email Notifications</span>
              </label>

              {formData.emailNotifications && (
                <div className="ml-6 grid grid-cols-2 gap-2">
                  {["Order Confirmation", "Shipping Update", "Delivery Confirmation", "Return Status"].map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600"
                        checked={formData.notificationTypes.includes(type)}
                        onChange={() => handleCheckboxChange("notificationTypes", type)}
                      />
                      <span className="ml-2 text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.invoiceGeneration}
                onChange={(e) => setFormData({ ...formData, invoiceGeneration: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Invoice Generation</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.returnRefundHandling}
                onChange={(e) => setFormData({ ...formData, returnRefundHandling: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Return/Refund Handling</span>
            </label>
          </div>
        </section>

        {/* Marketing & Sales */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Marketing & Sales</h3>

          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.discountCodes}
                onChange={(e) => setFormData({ ...formData, discountCodes: e.target.checked })}
              />
              <span className="ml-2 text-sm">Discount Codes/Coupons</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.promotionalBanners}
                onChange={(e) => setFormData({ ...formData, promotionalBanners: e.target.checked })}
              />
              <span className="ml-2 text-sm">Promotional Banners</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.newsletterSignup}
                onChange={(e) => setFormData({ ...formData, newsletterSignup: e.target.checked })}
              />
              <span className="ml-2 text-sm">Newsletter Signup</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.abandonedCartRecovery}
                onChange={(e) => setFormData({ ...formData, abandonedCartRecovery: e.target.checked })}
              />
              <span className="ml-2 text-sm">Abandoned Cart Recovery</span>
            </label>
          </div>
        </section>

        {/* Tax & Legal */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Tax & Legal</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Tax Calculation</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.taxCalculation}
              onChange={(e) => setFormData({ ...formData, taxCalculation: e.target.value })}
            >
              <option value="manual">Manual</option>
              <option value="automatic">Automatic</option>
              <option value="region-based">Region-based</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.termsAndConditions}
                onChange={(e) => setFormData({ ...formData, termsAndConditions: e.target.checked })}
              />
              <span className="ml-2 text-sm">Terms and Conditions</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.privacyPolicy}
                onChange={(e) => setFormData({ ...formData, privacyPolicy: e.target.checked })}
              />
              <span className="ml-2 text-sm">Privacy Policy</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.gdprCompliance}
                onChange={(e) => setFormData({ ...formData, gdprCompliance: e.target.checked })}
              />
              <span className="ml-2 text-sm">GDPR Compliance</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.cookieConsent}
                onChange={(e) => setFormData({ ...formData, cookieConsent: e.target.checked })}
              />
              <span className="ml-2 text-sm">Cookie Consent Banner</span>
            </label>

            <div>
              <label className="flex items-center mb-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600"
                  checked={formData.ageVerification}
                  onChange={(e) => setFormData({ ...formData, ageVerification: e.target.checked })}
                />
                <span className="ml-2 text-sm">Age Verification</span>
              </label>

              {formData.ageVerification && (
                <div className="ml-6">
                  <label className="block text-sm mb-1">Minimum Age</label>
                  <input
                    type="number"
                    min="13"
                    max="21"
                    className="w-24 px-3 py-1 border rounded"
                    value={formData.minimumAge || 18}
                    onChange={(e) => setFormData({ ...formData, minimumAge: parseInt(e.target.value) })}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Technical Preferences */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Technical Preferences</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Frontend Framework</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.frontendFramework}
                onChange={(e) => setFormData({ ...formData, frontendFramework: e.target.value })}
              >
                <option value="react">React</option>
                <option value="nextjs">Next.js</option>
                <option value="vue">Vue.js</option>
                <option value="angular">Angular</option>
                <option value="svelte">Svelte</option>
                <option value="vanilla">Vanilla JavaScript</option>
                <option value="custom">Custom/Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Styling Approach</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.stylingApproach}
                onChange={(e) => setFormData({ ...formData, stylingApproach: e.target.value })}
              >
                <option value="tailwind">Tailwind CSS</option>
                <option value="bootstrap">Bootstrap</option>
                <option value="material-ui">Material-UI</option>
                <option value="styled-components">Styled Components</option>
                <option value="css-modules">CSS Modules</option>
                <option value="custom">Custom CSS</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Mobile Responsiveness</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.mobileResponsive}
              onChange={(e) => setFormData({ ...formData, mobileResponsive: e.target.value })}
            >
              <option value="mobile-first">Mobile-First Design</option>
              <option value="desktop-first">Desktop-First Design</option>
              <option value="adaptive">Adaptive (separate layouts)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Backend Technology</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.backendTechnology}
                onChange={(e) => setFormData({ ...formData, backendTechnology: e.target.value })}
              >
                <option value="nodejs">Node.js</option>
                <option value="python">Python (Django/Flask)</option>
                <option value="php">PHP</option>
                <option value="ruby">Ruby on Rails</option>
                <option value="java">Java (Spring)</option>
                <option value="dotnet">.NET</option>
                <option value="serverless">Serverless</option>
                <option value="custom">Custom/Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Database</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.database}
                onChange={(e) => setFormData({ ...formData, database: e.target.value })}
              >
                <option value="postgresql">PostgreSQL</option>
                <option value="mysql">MySQL</option>
                <option value="mongodb">MongoDB</option>
                <option value="firebase">Firebase</option>
                <option value="supabase">Supabase</option>
                <option value="dynamodb">DynamoDB</option>
                <option value="custom">Custom/Other</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Hosting Preference (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Vercel, AWS, Heroku, etc."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.hostingPreference}
              onChange={(e) => setFormData({ ...formData, hostingPreference: e.target.value })}
            />
          </div>
        </section>

        {/* Admin Panel */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Admin Panel</h3>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needAdminPanel}
                onChange={(e) => setFormData({ ...formData, needAdminPanel: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Admin Dashboard Needed</span>
            </label>
          </div>

          {formData.needAdminPanel && (
            <div>
              <label className="block text-sm font-medium mb-2">Admin Features</label>
              <div className="grid grid-cols-2 gap-2">
                {["Product Management", "Order Management", "Customer Management", "Analytics", "Inventory Control", "Discount Management"].map((feature) => (
                  <label key={feature} className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600"
                      checked={formData.adminFeatures.includes(feature)}
                      onChange={() => handleCheckboxChange("adminFeatures", feature)}
                    />
                    <span className="ml-2 text-sm">{feature}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Additional Features */}
        <section className="border-b pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Additional Features</h3>

          <div className="mb-4">
            <label className="flex items-center mb-2">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.multiLanguage}
                onChange={(e) => setFormData({ ...formData, multiLanguage: e.target.checked })}
              />
              <span className="ml-2 text-sm font-medium">Multi-language Support</span>
            </label>

            {formData.multiLanguage && (
              <div className="ml-6">
                <label className="block text-sm mb-1">Languages</label>
                <input
                  type="text"
                  placeholder="e.g., English, Spanish, French"
                  className="w-full px-3 py-2 border rounded-lg"
                  value={formData.languages.join(", ")}
                  onChange={(e) => setFormData({ ...formData, languages: e.target.value.split(",").map(l => l.trim()) })}
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needBlog}
                onChange={(e) => setFormData({ ...formData, needBlog: e.target.checked })}
              />
              <span className="ml-2 text-sm">Blog/Content Pages</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needContactForm}
                onChange={(e) => setFormData({ ...formData, needContactForm: e.target.checked })}
              />
              <span className="ml-2 text-sm">Contact Form</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.needLiveChat}
                onChange={(e) => setFormData({ ...formData, needLiveChat: e.target.checked })}
              />
              <span className="ml-2 text-sm">Live Chat Support</span>
            </label>

            <div>
              <label className="flex items-center mb-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600"
                  checked={formData.analyticsIntegration}
                  onChange={(e) => setFormData({ ...formData, analyticsIntegration: e.target.checked })}
                />
                <span className="ml-2 text-sm">Analytics Integration</span>
              </label>

              {formData.analyticsIntegration && (
                <div className="ml-6">
                  <input
                    type="text"
                    placeholder="e.g., Google Analytics, Mixpanel"
                    className="w-full px-3 py-2 border rounded-lg"
                    value={formData.analyticsProvider}
                    onChange={(e) => setFormData({ ...formData, analyticsProvider: e.target.value })}
                  />
                </div>
              )}
            </div>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600"
                checked={formData.seoRequirements}
                onChange={(e) => setFormData({ ...formData, seoRequirements: e.target.checked })}
              />
              <span className="ml-2 text-sm">SEO Optimization</span>
            </label>
          </div>
        </section>

        {/* Custom Requirements */}
        <section className="pb-6">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">Custom Requirements</h3>
          <label className="block text-sm font-medium mb-2">Any specific requirements or features not covered above?</label>
          <textarea
            rows={5}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Describe any custom features, integrations, or specific requirements..."
            value={formData.customRequirements}
            onChange={(e) => setFormData({ ...formData, customRequirements: e.target.value })}
          />
        </section>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Generate Development Prompt
          </button>
        </div>
      </form>

      {/* Generated Prompt Display */}
      {generatedPrompt && (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg border-2 border-blue-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Generated Development Prompt</h3>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedPrompt);
                alert("Prompt copied to clipboard!");
              }}
              className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700"
            >
              Copy to Clipboard
            </button>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-white p-4 rounded border max-h-96 overflow-y-auto">
            {generatedPrompt}
          </pre>
        </div>
      )}
    </div>
  );
}
