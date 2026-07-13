// components/support/Chatbot.tsx
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  FaRobot,
  FaPaperPlane,
  FaUser,
  FaHeadset,
  FaLightbulb,
  FaTimes,
  FaChevronDown,
  FaComments,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaTag,
  FaSchool,
  FaGlobeAfrica,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

// ============================================
// CONFIGURATION - Add your API keys here
// ============================================
const OPENAI_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || "",
  model: "gpt-4",
  maxTokens: 500,
  temperature: 0.7,
  systemPrompt: `You are HypaBot, an AI assistant for Hypasoftware, an educational technology company based in Juba, South Sudan.
  
  COMPANY INFORMATION:
  - Founded: 2021
  - Location: Tongping, Juba, South Sudan (Near American Residence)
  - Website: https://hypasoftware.com
  - Support: 24/7 for urgent issues
  - Phone: +211 928 973 996
  - Email: info@hypasoftware.com

  LIVE PRODUCT:
  - HypaEDU (School Management System): https://school.hypasoftware.com
    * Comprehensive school management solution
    * Student Information System, Attendance, Grades, Fees, Timetable, Staff & Library Management
    * Built for low-bandwidth African environments with offline capability

  UPCOMING PRODUCTS:
  - LearnAfrica Platform: Interactive digital learning with localized African curriculum
  - ParentConnect: Real-time parent engagement and communication platform
  - EduAnalytics Suite: AI-powered analytics for educational insights
  - Teacher Assistant Pro: Lesson planning and classroom management tools
  - Smart Admissions: Streamlined enrollment and registration system

  PRICING (HypaEDU School Management System):
  - Standard License: One-time setup fee per school (includes implementation & training)
  - Multi-School Discount: Up to 40% off per additional school for institutions with multiple campuses
  - Early Adopter Program (First 10 schools): 50% off standard pricing
  - Annual Support: A small percentage of the license fee, with a graduated rate after the introductory period
  - Custom enterprise pricing available for large institutions
  - All prices include comprehensive implementation support and staff training

  KEY SELLING POINTS:
  - Purpose-built for African educational contexts
  - Offline-first architecture for areas with limited connectivity
  - Local currency payment options where available
  - Comprehensive implementation and training included
  - Serving 350+ schools across 12+ African countries

  When discussing pricing:
  - Never mention specific dollar amounts
  - Use percentages and value propositions
  - Emphasize the Early Adopter 50% discount
  - Mention multi-school volume discounts
  - Always offer to connect with sales for a personalized quote
  - Focus on ROI and educational impact`,
};

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "text" | "quick_reply" | "agent_handoff" | "error" | "product_link";
}

interface QuickReply {
  text: string;
  payload: string;
}

// Time formatter (SSR safe)
const formatTime = (timestamp: Date): string => {
  return timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Message Bubble Component
const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.sender === "user";

  return (
    <div className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
          <FaRobot className="w-4 h-4 text-white" />
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isUser
            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-md"
            : message.type === "agent_handoff"
              ? "bg-yellow-50 dark:bg-yellow-950/50 text-yellow-900 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-800 rounded-bl-md"
              : message.type === "error"
                ? "bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200 border border-red-200 dark:border-red-800 rounded-bl-md"
                : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-md"
        }`}
      >
        <p className="text-sm whitespace-pre-wrap leading-relaxed">
          {message.text}
        </p>
        <p
          className={`text-xs mt-1 ${
            isUser ? "text-white/70" : "text-gray-500 dark:text-gray-400"
          }`}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
      {isUser && (
        <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
          <FaUser className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  );
};

// Product Link Card Component
const ProductLinkCard = ({ url, label }: { url: string; label: string }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="ml-10 mt-2 inline-flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-200 dark:border-blue-800 rounded-xl hover:shadow-md transition-all duration-300 group"
  >
    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
      <FaExternalLinkAlt className="w-4 h-4 text-white" />
    </div>
    <div>
      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
        {label}
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400">{url}</p>
    </div>
    <HiArrowRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
  </a>
);

// Typing Indicator
const TypingIndicator = () => (
  <div className="flex gap-2">
    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
      <FaRobot className="w-4 h-4 text-white" />
    </div>
    <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-md">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" />
        <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce [animation-delay:0.15s]" />
        <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce [animation-delay:0.3s]" />
      </div>
    </div>
  </div>
);

// Quick Replies
const QuickRepliesBar = ({
  replies,
  onReply,
}: {
  replies: QuickReply[];
  onReply: (payload: string) => void;
}) => {
  if (!replies.length) return null;

  return (
    <div className="flex flex-wrap gap-2 ml-10">
      {replies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onReply(reply.payload)}
          className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs rounded-full hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors"
        >
          {reply.text}
        </button>
      ))}
    </div>
  );
};

// Suggested Questions
const SuggestedQuestions = ({
  onSelect,
}: {
  onSelect: (question: string) => void;
}) => {
  const questions = [
    "What products do you offer?",
    "Tell me about HypaEDU pricing",
    "What is the Early Adopter Program?",
    "Do you offer multi-school discounts?",
  ];

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 p-4">
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1">
        <FaLightbulb className="w-3 h-3 text-yellow-500" />
        Suggested questions:
      </p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => onSelect(question)}
            className="px-3 py-1.5 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 text-xs rounded-full hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors border border-gray-200 dark:border-gray-800"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Chatbot Component
const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! 👋 I'm HypaBot, your AI assistant for Hypasoftware. I can help you with:\n\n• Product information & live demos\n• Pricing & Early Adopter discounts\n• Technical support & setup guidance\n• Multi-school enterprise solutions\n\nHow can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
      type: "quick_reply",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [showProductLink, setShowProductLink] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const generateId = () =>
    `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

  const getQuickReplies = (): QuickReply[] => {
    const lastBotMessage = [...messages]
      .reverse()
      .find((m) => m.sender === "bot");
    if (!lastBotMessage) return [];

    const text = lastBotMessage.text.toLowerCase();
    if (
      text.includes("pricing") ||
      text.includes("discount") ||
      text.includes("%")
    ) {
      return [
        { text: "Early Adopter Program", payload: "early_adopter" },
        { text: "Multi-school pricing", payload: "multi_school" },
        { text: "Get custom quote", payload: "custom_quote" },
      ];
    }
    if (
      text.includes("product") ||
      text.includes("hypaedu") ||
      text.includes("offer")
    ) {
      return [
        { text: "Try HypaEDU Demo", payload: "try_demo" },
        { text: "See all products", payload: "all_products" },
        { text: "Feature details", payload: "features" },
      ];
    }
    return [
      { text: "Pricing info", payload: "pricing" },
      { text: "Product demo", payload: "try_demo" },
      { text: "Talk to sales", payload: "human_agent" },
    ];
  };

  // ============================================
  // ChatGPT API Integration
  // ============================================
  const callChatGPTAPI = useCallback(
    async (userMessage: string, conversationHistory: Message[]) => {
      if (!OPENAI_CONFIG.apiKey) {
        return null;
      }

      try {
        const apiMessages = [
          { role: "system", content: OPENAI_CONFIG.systemPrompt },
          ...conversationHistory.slice(-10).map((msg) => ({
            role: msg.sender === "user" ? "user" : "assistant",
            content: msg.text,
          })),
          { role: "user", content: userMessage },
        ];

        const response = await fetch(
          "https://api.openai.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${OPENAI_CONFIG.apiKey}`,
            },
            body: JSON.stringify({
              model: OPENAI_CONFIG.model,
              messages: apiMessages,
              max_tokens: OPENAI_CONFIG.maxTokens,
              temperature: OPENAI_CONFIG.temperature,
            }),
          },
        );

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();
        return data.choices[0].message.content;
      } catch (error) {
        console.error("ChatGPT API error:", error);
        return null;
      }
    },
    [],
  );

  // ============================================
  // Professional Local Response System
  // ============================================
  const getLocalResponse = (
    input: string,
  ): { text: string; showLink?: boolean } => {
    const lowerInput = input.toLowerCase();

    // Product / HypaEDU related
    if (
      lowerInput.includes("hypaedu") ||
      lowerInput.includes("live product") ||
      lowerInput.includes("current product") ||
      lowerInput.includes("school management") ||
      lowerInput.includes("demo") ||
      lowerInput.includes("try")
    ) {
      return {
        text: `Our flagship live product is **HypaEDU** — a comprehensive School Management System designed specifically for African educational institutions.

🔗 **Live Demo**: https://school.hypasoftware.com

HypaEDU streamlines:
• Student Information Management
• Attendance & Grade Tracking
• Fee & Financial Management
• Timetable Scheduling
• Staff & Library Management
• Offline-First Architecture for low-bandwidth areas

Would you like me to share our competitive pricing structure or connect you with our team for a personalized walkthrough?`,
        showLink: true,
      };
    }

    // All products
    if (
      lowerInput.includes("all product") ||
      lowerInput.includes("what product") ||
      lowerInput.includes("offer") ||
      lowerInput.includes("solution")
    ) {
      return {
        text: `We offer a comprehensive suite of educational technology solutions:

🟢 **HypaEDU** (Live): School Management System
🔗 https://school.hypasoftware.com

🚀 **Coming Soon:**
• **LearnAfrica Platform** — Interactive digital learning with localized curriculum
• **ParentConnect** — Real-time parent engagement & communication
• **EduAnalytics Suite** — AI-powered educational analytics
• **Teacher Assistant Pro** — Lesson planning & classroom management
• **Smart Admissions** — Streamlined enrollment & registration

Which solution would you like to learn more about?`,
      };
    }

    // Pricing - Professional percentage-based
    if (
      lowerInput.includes("price") ||
      lowerInput.includes("cost") ||
      lowerInput.includes("pricing") ||
      lowerInput.includes("how much") ||
      lowerInput.includes("fee")
    ) {
      return {
        text: `Here's our transparent pricing structure for **HypaEDU School Management System**:

📋 **Standard License**: One-time setup fee per school
• Includes full implementation & comprehensive staff training
• Covers all core modules: Student Management, Attendance, Grades, Fees, Timetable, Staff & Library

🏫 **Multi-School Institutions**: 
• **Up to 40% discount** per additional school
• Custom pricing based on your institution's total enrollment
• Centralized administration dashboard included

🎉 **Early Adopter Program** (Limited to first 10 schools):
• **50% off** standard licensing
• Annual support at just **~20% of the license fee** (introductory rate)
• Standard support rate applies after the 18-month introductory period
• Priority onboarding with a dedicated success manager

All plans include comprehensive implementation, ongoing staff training, and 24/7 technical support.

Would you like a tailored proposal for your institution?`,
      };
    }

    // Early Adopter / Discount
    if (
      lowerInput.includes("early") ||
      lowerInput.includes("discount") ||
      lowerInput.includes("offer") ||
      lowerInput.includes("50%") ||
      lowerInput.includes("promotion") ||
      lowerInput.includes("deal") ||
      lowerInput.includes("adopter")
    ) {
      return {
        text: `🎉 **Early Adopter Program** — Exclusive Launch Offer

We're offering the first 10 partner schools an exceptional value package:

✅ **50% off** our standard licensing fee
✅ Annual support at a **significantly reduced introductory rate** (~20% of license fee)
✅ Standard support rate applies after the **18-month introductory period**
✅ Priority implementation with a dedicated success manager
✅ Exclusive access to beta features and direct input on product roadmap
✅ Lock in these preferential terms for the full introductory period

This program is designed for forward-thinking institutions ready to lead the digital transformation of African education.

*Limited availability — several spots have already been reserved.*

Would you like to secure your institution's spot or speak with our partnerships team?`,
      };
    }

    // Multi-school / Institution
    if (
      lowerInput.includes("multiple") ||
      lowerInput.includes("institution") ||
      lowerInput.includes("network") ||
      lowerInput.includes("group of school") ||
      lowerInput.includes("chain")
    ) {
      return {
        text: `🏫 **Multi-School & Institutional Pricing**

For organizations managing multiple schools, we offer flexible enterprise pricing with significant volume benefits:

• **Standard**: Full license fee for your first school
• **Volume Discount**: **Up to 40% off** for each additional school within your network
• **Large Networks (5+ schools)**: Custom enterprise packages with additional savings
• Centralized management dashboard across all campuses
• Unified reporting, analytics, and consolidated administration

The exact discount structure is tailored to your institution's size and specific requirements.

I'd recommend scheduling a consultation with our team so we can design a package that maximizes value for your network. Would you like me to arrange that?`,
      };
    }

    // Support fee
    if (
      lowerInput.includes("support fee") ||
      lowerInput.includes("annual") ||
      lowerInput.includes("yearly") ||
      lowerInput.includes("maintenance") ||
      lowerInput.includes("renewal")
    ) {
      return {
        text: `🛠️ **Annual Support & Maintenance**

Our support program ensures your institution receives continuous value:

• 24/7 technical support with guaranteed response times
• Regular software updates & security patches
• New feature releases throughout the year
• Ongoing staff training & professional development resources
• Dedicated account manager for your institution

💰 **Introductory Rate** (Early Adopter Program):
• ~20% of the license fee annually
• Locked in for 18 months

📊 **Standard Rate**:
• ~28% of the license fee annually
• Applies after the introductory period or for non-Early Adopter schools

The support fee represents a fraction of the value delivered through continuous improvement, ensuring your system stays current with the latest advancements in educational technology.`,
      };
    }

    // Comparison / Value
    if (
      lowerInput.includes("compare") ||
      lowerInput.includes("competitor") ||
      lowerInput.includes("alternative") ||
      lowerInput.includes("why hypa") ||
      lowerInput.includes("benefit")
    ) {
      return {
        text: `📊 **Why Choose HypaEDU?**

**Cost Efficiency:**
• Our total cost of ownership is typically **30-50% lower** than international alternatives
• No hidden fees — transparent, upfront pricing
• Local currency payment options reduce forex exposure

**Built for Africa:**
• Offline-first architecture — works reliably even with intermittent connectivity
• Designed for African curricula, school calendars, and administrative requirements
• Lightweight — runs smoothly on existing hardware

**Comprehensive Support:**
• Local implementation team based in Africa
• Training conducted in context, understanding local educational environments
• 24/7 support from a team that understands your challenges

**Proven Impact:**
• Currently serving 350+ schools across 12+ African countries
• 450,000+ students impacted
• 12,500+ teachers supported

Would you like to see a detailed comparison or schedule a demo?`,
      };
    }

    // Greetings
    if (
      lowerInput.includes("hello") ||
      lowerInput.includes("hi") ||
      lowerInput.includes("hey") ||
      lowerInput.includes("good morning") ||
      lowerInput.includes("good afternoon")
    ) {
      return {
        text: `Hello! Welcome to Hypasoftware. 👋

I'm here to help you with:
• Our live product **HypaEDU** (School Management System)
• Pricing structure & Early Adopter discounts
• Product demonstrations
• Technical support & implementation

How can I assist you today?`,
      };
    }

    // Agent / Human
    if (
      lowerInput.includes("agent") ||
      lowerInput.includes("human") ||
      lowerInput.includes("person") ||
      lowerInput.includes("speak") ||
      lowerInput.includes("talk to") ||
      lowerInput.includes("representative") ||
      lowerInput.includes("sales")
    ) {
      return {
        text: `Absolutely! I'd be happy to connect you with our team. You can also reach us directly:

📞 **Phone**: +211 928 973 996
📧 **Email**: info@hypasoftware.com
📍 **Office**: Tongping, Juba, South Sudan

Our team can provide:
• Personalized pricing proposals
• Product demonstrations
• Implementation planning
• Answers to specific technical questions

Would you like me to transfer you now, or would you prefer to schedule a call at your convenience?`,
      };
    }

    // Default
    return {
      text: `Thank you for reaching out! I'm here to help with:

• **HypaEDU** — Our live School Management System with a free demo
• Pricing structure with Early Adopter discounts up to **50% off**
• Multi-school enterprise solutions with volume benefits
• Technical support & implementation guidance

What would you like to know more about?`,
    };
  };

  const handleSendMessage = useCallback(async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: generateId(),
      text: inputText.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);
    setShowProductLink(false);

    // Try ChatGPT API first
    const apiResponse = await callChatGPTAPI(userMessage.text, messages);

    // Use local response system
    const { text: responseText, showLink } = getLocalResponse(userMessage.text);

    const botMessage: Message = {
      id: generateId(),
      text: apiResponse || responseText,
      sender: "bot",
      timestamp: new Date(),
      type: "quick_reply",
    };

    setMessages((prev) => [...prev, botMessage]);
    setShowProductLink(!!showLink);
    setIsTyping(false);
  }, [inputText, messages, callChatGPTAPI]);

  const handleQuickReply = useCallback((payload: string) => {
    const payloadMap: Record<string, string> = {
      pricing: "Tell me about HypaEDU pricing",
      try_demo: "I want to see the HypaEDU demo",
      all_products: "What products do you offer?",
      features: "What features does HypaEDU have?",
      early_adopter: "Tell me about the Early Adopter Program",
      multi_school: "Do you have pricing for multiple schools?",
      custom_quote: "I'd like a custom quote for my institution",
      human_agent: "I want to speak with someone from sales",
      school_management: "Tell me about school management",
      learning_platform: "Tell me about the learning platform",
    };

    const mappedText = payloadMap[payload] || payload.replace(/_/g, " ");
    setInputText(mappedText);
    setTimeout(() => {
      document.querySelector<HTMLButtonElement>("[data-send-button]")?.click();
    }, 100);
  }, []);

  const handleSuggestedQuestion = useCallback((question: string) => {
    setInputText(question);
    setTimeout(() => {
      document.querySelector<HTMLButtonElement>("[data-send-button]")?.click();
    }, 100);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    },
    [handleSendMessage],
  );

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center relative">
              <FaRobot className="w-6 h-6 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-blue-600 rounded-full" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">HypaBot AI</h3>
              <p className="text-blue-100 text-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                Online — Instant Responses 24/7
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-blue-200 bg-white/10 px-3 py-1 rounded-full">
              AI-Powered
            </span>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
            >
              <FaChevronDown
                className={`w-4 h-4 text-white transition-transform duration-300 ${
                  !isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Body */}
      {isExpanded && (
        <>
          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div key={message.id} className="space-y-2">
                <MessageBubble message={message} />
                {message.type === "quick_reply" &&
                  index === messages.length - 1 && (
                    <QuickRepliesBar
                      replies={getQuickReplies()}
                      onReply={handleQuickReply}
                    />
                  )}
              </div>
            ))}
            {showProductLink && (
              <ProductLinkCard
                url="https://school.hypasoftware.com"
                label="Launch HypaEDU Live Demo"
              />
            )}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length <= 1 && (
            <SuggestedQuestions onSelect={handleSuggestedQuestion} />
          )}

          {/* Input Area */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="flex gap-2">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about products, pricing, or support..."
                rows={1}
                className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                disabled={isTyping}
              />
              <button
                data-send-button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                className="px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                <FaPaperPlane className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <FaLightbulb className="w-3 h-3" />
              Press Enter to send • Ask about pricing, products, or our Early
              Adopter Program
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Chatbot;
