// components/support/SupportContent.tsx
"use client";

import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import Chatbot from "./Chatbot";
import SupportTopics from "./SupportTopics";
import SupportForm from "./SupportForm";
import {
  FaBook,
  FaQuestionCircle,
  FaVideo,
  FaServer,
  FaHeadset,
  FaComments,
  FaTicketAlt,
} from "react-icons/fa";

const SupportContent = () => {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const quickResources = [
    {
      icon: FaBook,
      title: "Documentation",
      description: "Comprehensive guides and manuals",
      gradient: "from-blue-500 to-cyan-500",
      link: "/docs",
    },
    {
      icon: FaQuestionCircle,
      title: "FAQs",
      description: "Frequently asked questions",
      gradient: "from-green-500 to-emerald-500",
      link: "/faqs",
    },
    {
      icon: FaVideo,
      title: "Video Tutorials",
      description: "Step-by-step video guides",
      gradient: "from-purple-500 to-pink-500",
      link: "/tutorials",
    },
    {
      icon: FaServer,
      title: "System Status",
      description: "System status and updates",
      gradient: "from-orange-500 to-red-500",
      link: "/status",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <PageHeader
        badge="Help & Support"
        title="Support Center"
        subtitle="Find answers and get help with Hypasoftware products"
        description="Browse our knowledge base, chat with our AI assistant, or contact our support team for personalized help."
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Quick Resources */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {quickResources.map((resource, index) => {
            const IconComponent = resource.icon;
            return (
              <a
                key={index}
                href={resource.link}
                className="group bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${resource.gradient} rounded-xl flex items-center justify-center mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {resource.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {resource.description}
                </p>
              </a>
            );
          })}
        </div>

        {/* Chatbot Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
              AI Assistant
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
              Chat with HypaBot
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get instant answers from our AI-powered assistant. Available 24/7
              to help with your questions.
            </p>
          </div>
          <Chatbot />
        </div>

        {/* Topics & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Support Topics */}
          <div className="lg:col-span-2">
            <SupportTopics
              activeTopic={activeTopic}
              onTopicSelect={setActiveTopic}
            />
          </div>

          {/* Support Form */}
          <div>
            <SupportForm />
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
          <div className="relative">
            <FaHeadset className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              Need Immediate Assistance?
            </h3>
            <p className="text-blue-100 mb-4 max-w-lg mx-auto">
              Our support team is available 24/7 for urgent issues. Call us
              directly for immediate help.
            </p>
            <a
              href="tel:+211928973996"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all duration-300"
            >
              <FaHeadset className="w-5 h-5" />
              +211 928 973 996
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportContent;
