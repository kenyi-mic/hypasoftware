// components/support/SupportTopics.tsx
"use client";

import { supportTopics } from "@/lib/data";
import { useState } from "react";
import {
  FaChevronDown,
  FaQuestionCircle,
  FaBook,
  FaPhone,
  FaCalendarAlt,
  FaArrowRight,
  FaSearch,
} from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";
import Link from "next/link";

interface SupportTopicsProps {
  activeTopic: string | null;
  onTopicSelect: (topicId: string) => void;
}

const SupportTopics = ({ onTopicSelect }: SupportTopicsProps) => {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleTopic = (topicId: string) => {
    setExpandedTopic(expandedTopic === topicId ? null : topicId);
  };

  // Get icon component for each topic based on its id
  const getTopicIcon = (topicId: string) => {
    const icons: Record<string, React.ComponentType<{ className?: string }>> = {
      "getting-started": FaBook,
      "technical-support": FaQuestionCircle,
      "billing-pricing": FaQuestionCircle,
      "features-guides": FaBook,
      integration: FaQuestionCircle,
      "offline-features": FaQuestionCircle,
    };
    return icons[topicId] || FaQuestionCircle;
  };

  // Get gradient for each topic
  const getTopicGradient = (topicId: string): string => {
    const gradients: Record<string, string> = {
      "getting-started": "from-blue-500 to-cyan-500",
      "technical-support": "from-purple-500 to-pink-500",
      "billing-pricing": "from-green-500 to-emerald-500",
      "features-guides": "from-orange-500 to-red-500",
      integration: "from-indigo-500 to-violet-500",
      "offline-features": "from-teal-500 to-green-500",
    };
    return gradients[topicId] || "from-blue-500 to-purple-500";
  };

  // Filter topics based on search
  const filteredTopics = supportTopics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.questions.some((q) =>
        q.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <FaBook className="w-6 h-6 text-blue-500" />
          Support Topics
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Browse our knowledge base by category to find answers to common
          questions
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search topics and questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Topics List */}
      {filteredTopics.length === 0 ? (
        <div className="text-center py-12">
          <FaSearch className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No topics found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Try adjusting your search terms
          </p>
          <button
            onClick={() => setSearchQuery("")}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTopics.map((topic) => {
            const IconComponent = getTopicIcon(topic.id);
            const gradient = getTopicGradient(topic.id);
            const isExpanded = expandedTopic === topic.id;

            return (
              <div
                key={topic.id}
                className={`bg-white dark:bg-gray-950 rounded-xl border transition-all duration-300 ${
                  isExpanded
                    ? "border-blue-300 dark:border-blue-700 shadow-lg"
                    : "border-gray-200 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800"
                }`}
              >
                {/* Topic Header */}
                <button
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full p-5 text-left flex items-center gap-4"
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                      isExpanded ? "scale-110" : ""
                    } transition-transform duration-300`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {topic.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm truncate">
                      {topic.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                      {topic.questions.length} questions
                    </span>
                    <HiChevronDown
                      className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-blue-500" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-800">
                    <div className="pt-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <FaQuestionCircle className="w-4 h-4 text-blue-500" />
                        Common Questions:
                      </h4>
                      <ul className="space-y-1.5 mb-5">
                        {topic.questions.map((question, index) => (
                          <li key={index}>
                            <button
                              onClick={() => onTopicSelect(topic.id)}
                              className="w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 py-2 px-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors flex items-center gap-2 group"
                            >
                              <FaArrowRight className="w-3 h-3 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                              {question}
                            </button>
                          </li>
                        ))}
                      </ul>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => onTopicSelect(topic.id)}
                          className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2"
                        >
                          Get Help
                          <FaArrowRight className="w-3 h-3" />
                        </button>
                        <Link
                          href={`/docs/${topic.id}`}
                          className="px-5 py-2.5 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 flex items-center gap-2"
                        >
                          <FaBook className="w-4 h-4" />
                          View Documentation
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Contact CTA */}
      <div className="mt-8 p-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

        <div className="relative">
          <FaQuestionCircle className="w-10 h-10 text-white/80 mb-3" />
          <h3 className="text-lg font-bold mb-2">
            Can&apos;t find what you need?
          </h3>
          <p className="text-blue-100 text-sm mb-4 leading-relaxed">
            Our support team is ready to help you with any specific questions or
            issues. We typically respond within 2 hours.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact/support"
              className="px-5 py-2.5 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all duration-300 flex items-center gap-2 text-sm"
            >
              <FaPhone className="w-4 h-4" />
              Contact Support
            </Link>
            <button className="px-5 py-2.5 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center gap-2 text-sm">
              <FaCalendarAlt className="w-4 h-4" />
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportTopics;
