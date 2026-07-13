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
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

// ============================================
// CONFIGURATION - Add your API keys here
// ============================================
const OPENAI_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || "YOUR_OPENAI_API_KEY",
  model: "gpt-4",
  maxTokens: 500,
  temperature: 0.7,
  systemPrompt: `You are HypaBot, an AI assistant for Hypasoftware, an educational technology company based in Juba, South Sudan.
  
  Key information:
  - Company: Hypasoftware, founded in 2021
  - Location: Tongping, Juba, South Sudan (Near American Residence)
  - Products: School Manager Pro, LearnAfrica Platform, ParentConnect, EduAnalytics
  - Pricing: Starts at $50/month for small schools
  - Support: Available 24/7 for urgent issues
  - Phone: +211 928 973 996
  - Email: info@hypasoftware.com
  
  You help with: product information, pricing, technical support, setup guidance, and general inquiries.
  Be friendly, professional, and concise.`,
};

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "text" | "quick_reply" | "agent_handoff" | "error";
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
    "What's the pricing for a school with 500 students?",
    "How does the offline mode work?",
    "Can I integrate with existing systems?",
    "Do you offer teacher training?",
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
      text: "Hello! 👋 I'm HypaBot, your AI assistant. I can help you with product info, pricing, technical support, and more. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
      type: "quick_reply",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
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
    if (text.includes("pricing") || text.includes("cost")) {
      return [
        { text: "Get custom quote", payload: "custom_quote" },
        { text: "Compare plans", payload: "compare_plans" },
      ];
    }
    if (text.includes("product") || text.includes("offer")) {
      return [
        { text: "School Management", payload: "school_management" },
        { text: "Learning Platform", payload: "learning_platform" },
      ];
    }
    if (text.includes("support") || text.includes("help")) {
      return [
        { text: "Talk to agent", payload: "human_agent" },
        { text: "View FAQs", payload: "faqs" },
      ];
    }
    return [
      { text: "Pricing info", payload: "pricing" },
      { text: "Product features", payload: "features" },
      { text: "Talk to agent", payload: "human_agent" },
    ];
  };

  // ============================================
  // ChatGPT API Integration
  // ============================================
  const callChatGPTAPI = useCallback(
    async (userMessage: string, conversationHistory: Message[]) => {
      if (
        !OPENAI_CONFIG.apiKey ||
        OPENAI_CONFIG.apiKey === "YOUR_OPENAI_API_KEY"
      ) {
        // Fallback to local responses if no API key
        return null;
      }

      try {
        const messages = [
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
              messages,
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

  // Local fallback responses
  const getLocalResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    if (
      lowerInput.includes("price") ||
      lowerInput.includes("cost") ||
      lowerInput.includes("pricing")
    ) {
      return "Our pricing starts at $50/month for small schools (up to 100 students). We have flexible plans that scale with your needs. Would you like a custom quote for your institution?";
    }
    if (lowerInput.includes("product") || lowerInput.includes("feature")) {
      return "We offer several products: School Manager Pro (administration), LearnAfrica Platform (digital learning), ParentConnect (parent engagement), and EduAnalytics (analytics). Which one would you like to know more about?";
    }
    if (
      lowerInput.includes("support") ||
      lowerInput.includes("help") ||
      lowerInput.includes("issue")
    ) {
      return "I can help with technical issues! Please describe the problem you're experiencing, and I'll guide you through troubleshooting. For urgent issues, I can connect you with our support team available 24/7.";
    }
    if (lowerInput.includes("setup") || lowerInput.includes("install")) {
      return "Setup typically takes 1-2 weeks. We provide full implementation support including data migration, configuration, and staff training. Our team will guide you through every step.";
    }
    if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
      return "Hello! How can I help you today? I can assist with product information, pricing, technical support, and more.";
    }
    if (
      lowerInput.includes("agent") ||
      lowerInput.includes("human") ||
      lowerInput.includes("person")
    ) {
      return "I can connect you with a human support agent. Would you like me to transfer you now? You can also reach us directly at +211 928 973 996 or info@hypasoftware.com.";
    }

    return "Thanks for your question! I'm here to help with Hypasoftware products, pricing, support, and setup. Could you provide more details about what you're looking for?";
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

    // Try ChatGPT API first
    const apiResponse = await callChatGPTAPI(userMessage.text, messages);

    // Fallback to local response
    const responseText = apiResponse || getLocalResponse(userMessage.text);

    const botMessage: Message = {
      id: generateId(),
      text: responseText,
      sender: "bot",
      timestamp: new Date(),
      type: "quick_reply",
    };

    setMessages((prev) => [...prev, botMessage]);
    setIsTyping(false);
  }, [inputText, messages, callChatGPTAPI]);

  const handleQuickReply = useCallback((payload: string) => {
    setInputText(payload.replace(/_/g, " "));
    setTimeout(() => {
      // Trigger send after state update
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
                Online - Powered by AI
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-blue-200 bg-white/10 px-3 py-1 rounded-full">
              GPT-4
            </span>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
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
                placeholder="Type your message..."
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
              Press Enter to send • Get instant AI-powered responses 24/7
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Chatbot;
