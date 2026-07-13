// components/support/SupportForm.tsx
"use client";

import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaTag,
  FaExclamationTriangle,
  FaFileAlt,
  FaPaperPlane,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";

interface SupportFormData {
  name: string;
  email: string;
  subject: string;
  priority: "low" | "medium" | "high" | "urgent";
  topic: string;
  description: string;
}

const SupportForm = () => {
  const [formData, setFormData] = useState<SupportFormData>({
    name: "",
    email: "",
    subject: "",
    priority: "medium",
    topic: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        priority: "medium",
        topic: "",
        description: "",
      });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const supportTopics = [
    "Technical Issue",
    "Billing Question",
    "Feature Request",
    "Account Problem",
    "Setup Assistance",
    "Integration Help",
    "Other",
  ];

  const priorityInfo = {
    low: {
      label: "Low",
      response: "24 hours",
      gradient: "from-green-500 to-emerald-500",
    },
    medium: {
      label: "Medium",
      response: "4 hours",
      gradient: "from-yellow-500 to-orange-500",
    },
    high: {
      label: "High",
      response: "2 hours",
      gradient: "from-orange-500 to-red-500",
    },
    urgent: {
      label: "Urgent",
      response: "1 hour",
      gradient: "from-red-500 to-rose-500",
    },
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:p-8 sticky top-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
        <FaFileAlt className="w-6 h-6 text-blue-500" />
        Submit a Ticket
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Can&apos;t find the answer? Our support team will help you within hours.
      </p>

      {submitStatus === "success" && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 flex items-center gap-3">
          <FaCheckCircle className="w-5 h-5" />
          <span className="font-medium">
            Ticket created! We&apos;ll get back to you soon.
          </span>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 flex items-center gap-3">
          <FaExclamationTriangle className="w-5 h-5" />
          <span className="font-medium">
            Error creating ticket. Please try again.
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Full Name *
          </label>
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Your full name"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email *
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Topic *
          </label>
          <select
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="">Select a topic</option>
            {supportTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Priority *
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {Object.entries(priorityInfo).map(([key, info]) => (
              <option key={key} value={key}>
                {info.label} - Response within {info.response}
              </option>
            ))}
          </select>
          <span
            className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${priorityInfo[formData.priority].gradient} text-white`}
          >
            Response within {priorityInfo[formData.priority].response}
          </span>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Subject *
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Brief description of your issue"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-vertical"
            placeholder="Describe your issue in detail..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <FaSpinner className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <FaPaperPlane className="w-5 h-5" />
              Submit Ticket
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-500 dark:text-gray-400">
          Emergency? Call{" "}
          <strong className="text-blue-600 dark:text-blue-400">
            +211 928 973 996
          </strong>
        </p>
      </form>
    </div>
  );
};

export default SupportForm;
