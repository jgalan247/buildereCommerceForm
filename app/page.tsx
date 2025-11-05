"use client";

import { useState } from "react";
import DeveloperForm from "@/components/DeveloperForm";
import CustomerForm from "@/components/CustomerForm";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"customer" | "developer">("customer");

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            eCommerce Requirements Builder
          </h1>
          <p className="text-lg text-gray-600">
            Choose your form below to generate a detailed prompt for building your eCommerce website
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1 inline-flex">
            <button
              onClick={() => setActiveTab("customer")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "customer"
                  ? "bg-purple-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Customer Form
            </button>
            <button
              onClick={() => setActiveTab("developer")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "developer"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Developer Form
            </button>
          </div>
        </div>

        {/* Form Description */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 max-w-4xl mx-auto">
          {activeTab === "customer" ? (
            <div>
              <h2 className="text-2xl font-bold text-purple-600 mb-2">Customer Form</h2>
              <p className="text-gray-700">
                <strong>For business owners and clients:</strong> This simplified form uses friendly language
                to help you describe your eCommerce needs without technical jargon. Perfect for
                gathering initial requirements and understanding what kind of online store you want to build.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-blue-600 mb-2">Developer Form</h2>
              <p className="text-gray-700">
                <strong>For developers and technical teams:</strong> This comprehensive form captures all
                technical specifications needed for development. It includes detailed options for
                technology stack, integrations, and advanced features to ensure nothing is missed.
              </p>
            </div>
          )}
        </div>

        {/* Forms */}
        <div className="mb-8">
          {activeTab === "customer" ? <CustomerForm /> : <DeveloperForm />}
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 text-sm mt-12">
          <p>
            Fill out the form above and click the generate button to create a detailed prompt
            for building your eCommerce website.
          </p>
          <p className="mt-2">
            You can then use this prompt with AI tools or share it with your development team.
          </p>
        </div>
      </div>
    </main>
  );
}
