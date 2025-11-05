"use client";

import { useState } from "react";
import { CustomerFormData } from "@/types/ecommerce";
import { generateCustomerPrompt } from "@/utils/promptGenerator";

export default function CustomerForm() {
  const [formData, setFormData] = useState<CustomerFormData>({
    businessName: "",
    businessType: "",
    businessDescription: "",
    productTypes: [],
    estimatedProductCount: "",
    needVariations: false,
    preferredPaymentProvider: "",
    paymentMethods: [],
    needShipping: "yes",
    shippingRegions: "",
    needCustomerAccounts: true,
    needProductReviews: false,
    needWishlist: false,
    needDiscountCodes: false,
    needNewsletter: false,
    additionalFeatures: "",
    budget: "",
    timeline: "",
  });

  const [generatedPrompt, setGeneratedPrompt] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = generateCustomerPrompt(formData);
    setGeneratedPrompt(prompt);
  };

  const handleCheckboxChange = (field: keyof CustomerFormData, value: string) => {
    const currentValues = formData[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setFormData({ ...formData, [field]: newValues });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Tell Us About Your Online Store</h2>
      <p className="text-gray-600 mb-8">Help us understand what you need for your eCommerce website</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Information */}
        <section className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">About Your Business</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Business Name*</label>
              <input
                type="text"
                required
                placeholder="e.g., My Awesome Shop"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">What type of business do you have?*</label>
              <input
                type="text"
                required
                placeholder="e.g., Fashion boutique, Electronics store, Handmade crafts"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Briefly describe your business*</label>
              <textarea
                required
                rows={3}
                placeholder="Tell us what makes your business special..."
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.businessDescription}
                onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
              />
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">About Your Products</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">What will you be selling?* (Check all that apply)</label>
              <div className="space-y-2">
                {[
                  { value: "Physical Products", label: "Physical products (shipped items)" },
                  { value: "Digital Downloads", label: "Digital products (downloads, e-books, music)" },
                  { value: "Services", label: "Services (consulting, lessons, etc.)" },
                  { value: "Bookings/Appointments", label: "Appointments or bookings" }
                ].map((type) => (
                  <label key={type.value} className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-purple-600"
                      checked={formData.productTypes.includes(type.value)}
                      onChange={() => handleCheckboxChange("productTypes", type.value)}
                    />
                    <span className="ml-2 text-sm">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">How many products do you plan to sell?</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.estimatedProductCount}
                onChange={(e) => setFormData({ ...formData, estimatedProductCount: e.target.value })}
              >
                <option value="">Select approximate range</option>
                <option value="1-10">Just a few (1-10 products)</option>
                <option value="11-50">Small collection (11-50 products)</option>
                <option value="51-200">Medium catalog (51-200 products)</option>
                <option value="201-1000">Large catalog (201-1000 products)</option>
                <option value="1000+">Extensive catalog (1000+ products)</option>
              </select>
            </div>

            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-purple-600"
                  checked={formData.needVariations}
                  onChange={(e) => setFormData({ ...formData, needVariations: e.target.checked })}
                />
                <span className="ml-2 text-sm">My products come in different options (sizes, colors, styles, etc.)</span>
              </label>
            </div>
          </div>
        </section>

        {/* Payment */}
        <section className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Payment Options</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Preferred payment service provider*</label>
              <select
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.preferredPaymentProvider}
                onChange={(e) => setFormData({ ...formData, preferredPaymentProvider: e.target.value })}
              >
                <option value="">Choose your payment provider</option>
                <option value="stripe">Stripe (most popular)</option>
                <option value="sumup">SumUp</option>
                <option value="citypay">CityPay</option>
                <option value="paypal">PayPal</option>
                <option value="square">Square</option>
                <option value="not-sure">Not sure yet</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">How do you want customers to pay?* (Check all that apply)</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {["Credit Card", "Debit Card", "PayPal", "Apple Pay", "Google Pay"].map((method) => (
                  <label key={method} className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-purple-600"
                      checked={formData.paymentMethods.includes(method)}
                      onChange={() => handleCheckboxChange("paymentMethods", method)}
                    />
                    <span className="ml-2 text-sm">{method}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Shipping */}
        <section className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Shipping & Delivery</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Will you need to ship products?</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.needShipping}
                onChange={(e) => setFormData({ ...formData, needShipping: e.target.value })}
              >
                <option value="yes">Yes, I'll ship physical products</option>
                <option value="no">No, digital only or in-person pickup</option>
                <option value="mixed">Some products need shipping, some don't</option>
              </select>
            </div>

            {formData.needShipping !== "no" && (
              <div>
                <label className="block text-sm font-medium mb-2">Where will you ship?</label>
                <input
                  type="text"
                  placeholder="e.g., Nationwide, Internationally, Local area only"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  value={formData.shippingRegions}
                  onChange={(e) => setFormData({ ...formData, shippingRegions: e.target.value })}
                />
              </div>
            )}
          </div>
        </section>

        {/* Features */}
        <section className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Website Features</h3>

          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-purple-600"
                checked={formData.needCustomerAccounts}
                onChange={(e) => setFormData({ ...formData, needCustomerAccounts: e.target.checked })}
              />
              <span className="ml-2 text-sm">Customer accounts (login, order history, saved addresses)</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-purple-600"
                checked={formData.needWishlist}
                onChange={(e) => setFormData({ ...formData, needWishlist: e.target.checked })}
              />
              <span className="ml-2 text-sm">Wishlist or favorites feature</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-purple-600"
                checked={formData.needProductReviews}
                onChange={(e) => setFormData({ ...formData, needProductReviews: e.target.checked })}
              />
              <span className="ml-2 text-sm">Customer reviews and ratings</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-purple-600"
                checked={formData.needDiscountCodes}
                onChange={(e) => setFormData({ ...formData, needDiscountCodes: e.target.checked })}
              />
              <span className="ml-2 text-sm">Discount codes and coupons</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-purple-600"
                checked={formData.needNewsletter}
                onChange={(e) => setFormData({ ...formData, needNewsletter: e.target.checked })}
              />
              <span className="ml-2 text-sm">Newsletter signup</span>
            </label>
          </div>
        </section>

        {/* Additional Information */}
        <section className="border-b pb-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Additional Information</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">What's your budget range?</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              >
                <option value="">Select budget range</option>
                <option value="under-5k">Under $5,000</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k-25k">$10,000 - $25,000</option>
                <option value="25k-50k">$25,000 - $50,000</option>
                <option value="50k+">$50,000+</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">When do you need this completed?</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
              >
                <option value="">Select timeline</option>
                <option value="asap">As soon as possible</option>
                <option value="1-month">Within 1 month</option>
                <option value="2-3-months">2-3 months</option>
                <option value="3-6-months">3-6 months</option>
                <option value="flexible">Flexible timeline</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Anything else we should know?</label>
              <textarea
                rows={4}
                placeholder="Tell us about any specific features, design preferences, or special requirements..."
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                value={formData.additionalFeatures}
                onChange={(e) => setFormData({ ...formData, additionalFeatures: e.target.value })}
              />
            </div>
          </div>
        </section>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
          >
            Generate My Requirements
          </button>
        </div>
      </form>

      {/* Generated Prompt Display */}
      {generatedPrompt && (
        <div className="mt-8 p-6 bg-purple-50 rounded-lg border-2 border-purple-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Your eCommerce Requirements</h3>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedPrompt);
                alert("Requirements copied to clipboard!");
              }}
              className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700"
            >
              Copy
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
