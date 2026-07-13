// components/projects/ProjectsCTA.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaKey,
  FaCopy,
  FaExternalLinkAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { MdVisibility, MdVisibilityOff, MdCalendarToday } from "react-icons/md";

const ProjectsCTA = () => {
  const [showCredentials, setShowCredentials] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const trustIndicators = [
    "No credit card required",
    "Instant access",
    "Pre-loaded with sample data",
    "Full-featured demo",
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Content */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 backdrop-blur-sm rounded-full border border-green-500/20 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm text-green-300 font-medium">
                Live Demo Available
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Experience{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                HypaEDU
              </span>{" "}
              in Action
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              See how our school management system streamlines operations,
              enhances communication, and transforms educational institutions
              across Africa.
            </p>
          </div>

          {/* Demo Credentials Card */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <FaKey className="w-5 h-5 text-white" />
                </div>
                Demo Credentials
              </h3>
              <button
                onClick={() => setShowCredentials(!showCredentials)}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-blue-300 hover:text-blue-200 transition-all duration-300 border border-white/10"
              >
                {showCredentials ? (
                  <>
                    <MdVisibilityOff className="w-4 h-4" />
                    Hide
                  </>
                ) : (
                  <>
                    <MdVisibility className="w-4 h-4" />
                    Show
                  </>
                )}
              </button>
            </div>

            {showCredentials && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-blue-500/30 transition-all duration-300">
                  <label className="text-xs text-blue-300 mb-2 block font-medium uppercase tracking-wider">
                    Username / Email
                  </label>
                  <div className="flex items-center justify-between">
                    <code className="text-white font-mono text-lg font-semibold">
                      admin
                    </code>
                    <button
                      onClick={() => handleCopy("admin", "username")}
                      className="p-2 rounded-lg bg-white/5 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 transition-all duration-300"
                      title="Copy username"
                    >
                      {copiedField === "username" ? (
                        <FaCheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <FaCopy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-5 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
                  <label className="text-xs text-blue-300 mb-2 block font-medium uppercase tracking-wider">
                    Password
                  </label>
                  <div className="flex items-center justify-between">
                    <code className="text-white font-mono text-lg font-semibold">
                      Hypa@123
                    </code>
                    <button
                      onClick={() => handleCopy("Hypa@123", "password")}
                      className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-blue-400 hover:text-blue-300 transition-all duration-300"
                      title="Copy password"
                    >
                      {copiedField === "password" ? (
                        <FaCheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <FaCopy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!showCredentials && (
              <div className="flex items-center gap-3 text-blue-200/70">
                <MdVisibility className="w-5 h-5 text-blue-400" />
                <p className="text-sm">
                  Click the &quot;Show&quot; button to reveal demo credentials
                  for accessing HypaEDU
                </p>
              </div>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="https://school.hypasoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 inline-flex items-center justify-center gap-3 overflow-hidden"
            >
              <FaExternalLinkAlt className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="relative z-10">Launch Live Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white via-blue-50 to-purple-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>

            <Link
              href="/contact"
              className="group w-full sm:w-auto px-8 py-4 border-2 border-white/20 hover:border-white/40 text-white font-semibold rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2 hover:bg-white/5"
            >
              <MdCalendarToday className="w-5 h-5" />
              Schedule a Demo
              <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="text-center">
            <div className="flex flex-wrap justify-center gap-6 mb-4">
              {trustIndicators.map((indicator, index) => (
                <span
                  key={index}
                  className="flex items-center gap-2 text-blue-200/80 text-sm"
                >
                  <FaCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  {indicator}
                </span>
              ))}
            </div>
            <p className="text-blue-200/50 text-xs flex items-center justify-center gap-2">
              <FaKey className="w-3 h-3" />
              Use credentials above to log in and explore all features
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCTA;
