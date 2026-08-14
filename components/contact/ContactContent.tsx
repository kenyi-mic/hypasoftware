// components/contact/ContactContent.tsx
"use client";

import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import OfficeMap from "./OfficeMap";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import type { ContactFormData } from "@/types/contact";

const ContactContent = (): React.ReactElement => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (formData: ContactFormData): Promise<void> => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Send to API endpoint
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      setSubmitStatus("success");
    } catch (error: unknown) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");

      // Reset error after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: FaPhone,
      title: "Call Us",
      details: "+211 928 973 996",
      description: "Mon-Fri, 8AM-6PM EAT",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
      details: "info@hypasoftware.com",
      description: "We respond within 24 hours",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Visit Us",
      details: "Tongping, Juba",
      description: "Near American Residence",
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <PageHeader
        badge="Get In Touch"
        title="Contact Us"
        subtitle="Let's work together to transform education across Africa"
        description="Have questions about our solutions? Interested in partnership opportunities? We'd love to hear from you."
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Methods Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-900 dark:text-white font-semibold mb-1">
                  {method.details}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {method.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Send us a Message
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Fill out the form below and our team will get back to you within
                24 hours.
              </p>

              {/* Success Message */}
              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 flex items-center gap-3">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">
                    Thank you for your message! We&apos;ll get back to you soon.
                  </span>
                </div>
              )}

              {/* Error Message */}
              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 flex items-center gap-3">
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">
                    Sorry, there was an error sending your message. Please try
                    again.
                  </span>
                </div>
              )}

              <ContactForm
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>

          {/* Contact Information Sidebar */}
          <div>
            <ContactInfo />
          </div>
        </div>

        {/* Office Map */}
        <OfficeMap />
      </div>
    </div>
  );
};

export default ContactContent;
