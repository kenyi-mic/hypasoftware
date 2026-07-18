// app/not-found.tsx
"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHome,
  FaSearch,
  FaHeadset,
  FaArrowRight,
  FaExclamationTriangle,
  FaLightbulb,
  FaRocket,
  FaProjectDiagram,
  FaInfoCircle,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

const NotFoundPage = () => {
  const pathname = usePathname();

  // Derived values — computed directly during render, not via setState in an effect.
  const clickedLink = pathname;

  const isInternalLink = useMemo(() => {
    const commonExternalDomains = [".com", ".org", ".net", ".edu", ".gov"];
    const isLikelyExternal = commonExternalDomains.some((domain) =>
      pathname.toLowerCase().includes(domain),
    );
    return !isLikelyExternal;
  }, [pathname]);

  const suggestedFixes = useMemo(() => {
    const fixes: {
      type: string;
      message: string;
      correctPath: string;
    }[] = [];

    if (pathname.includes("abot") || pathname.includes("abou")) {
      fixes.push({
        type: "typo",
        message: 'Did you mean "/about"?',
        correctPath: "/about/who-we-are",
      });
    }

    if (pathname.includes("projct") || pathname.includes("projet")) {
      fixes.push({
        type: "typo",
        message: 'Did you mean "/projects"?',
        correctPath: "/projects",
      });
    }

    if (pathname.includes("contct") || pathname.includes("contat")) {
      fixes.push({
        type: "typo",
        message: 'Did you mean "/contact"?',
        correctPath: "/contact/contact",
      });
    }

    if (pathname.includes("blog") || pathname.includes("news")) {
      fixes.push({
        type: "typo",
        message: "Looking for our blog?",
        correctPath: "/blog",
      });
    }

    if (pathname.includes("team") || pathname.includes("staff")) {
      fixes.push({
        type: "typo",
        message: "Looking for our team?",
        correctPath: "/about/our-team",
      });
    }

    if (pathname.toLowerCase() !== pathname) {
      fixes.push({
        type: "case_sensitivity",
        message: "URLs are case-sensitive. Try using lowercase.",
        correctPath: pathname.toLowerCase(),
      });
    }

    if (pathname.endsWith("/") && pathname !== "/") {
      fixes.push({
        type: "trailing_slash",
        message: "Try without the trailing slash",
        correctPath: pathname.slice(0, -1),
      });
    }

    return fixes;
  }, [pathname]);

  const hasSuggestedFixes = suggestedFixes.length > 0;

  // This is a genuine side effect (logging to an external system: the console),
  // so it stays in useEffect. It does not call setState.
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.warn(`404 Error: User attempted to access ${pathname}`);
    }
  }, [pathname]);

  const popularPages = [
    {
      name: "Home",
      path: "/",
      description: "Return to our homepage",
      icon: FaHome,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Projects",
      path: "/projects",
      description: "Explore our educational solutions",
      icon: FaProjectDiagram,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "About Us",
      path: "/about/who-we-are",
      description: "Learn about our mission",
      icon: FaInfoCircle,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      name: "Contact",
      path: "/contact/contact",
      description: "Get in touch with our team",
      icon: FaEnvelope,
      gradient: "from-orange-500 to-red-500",
    },
    {
      name: "Support",
      path: "/contact/support",
      description: "Get help and technical support",
      icon: FaHeadset,
      gradient: "from-indigo-500 to-violet-500",
    },
    {
      name: "Live Demo",
      path: "https://school.hypasoftware.com",
      description: "Try HypaEDU live demo",
      icon: FaRocket,
      gradient: "from-teal-500 to-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 relative flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl w-full text-center">
        {/* 404 Number */}
        <div className="mb-6">
          <div className="relative inline-block">
            <span className="text-[150px] sm:text-[200px] font-bold text-gray-100 dark:text-gray-900 select-none">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[150px] sm:text-[200px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                404
              </span>
            </div>
          </div>
        </div>

        {/* Main Message */}
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto leading-relaxed">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has
            been moved to a new location.
          </p>
        </div>

        {/* Error Details Card */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-8 text-left">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <FaExclamationTriangle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                We couldn&apos;t find that page
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                The requested URL{" "}
                <code className="px-2 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-sm font-mono text-blue-600 dark:text-blue-400">
                  {clickedLink}
                </code>{" "}
                could not be found on this server.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                {isInternalLink
                  ? "This appears to be an internal link that may be broken or outdated."
                  : "This looks like it might be an external link. Please verify the URL and try again."}
              </p>
            </div>
          </div>

          {/* Suggested Fixes */}
          {hasSuggestedFixes && (
            <div className="mt-5 pt-5 border-t border-gray-200 dark:border-gray-800">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide flex items-center gap-2">
                <FaLightbulb className="w-4 h-4 text-yellow-500" />
                Quick Fixes
              </h4>
              <div className="space-y-2">
                {suggestedFixes.map((fix, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
                  >
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {fix.message}
                    </p>
                    <Link
                      href={fix.correctPath}
                      className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 whitespace-nowrap flex items-center gap-1.5"
                    >
                      Go There
                      <FaArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Popular Pages */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-2">
            <FaSearch className="w-5 h-5 text-blue-500" />
            You might be looking for...
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {popularPages.map((page) => {
              const IconComponent = page.icon;
              const isExternal = page.path.startsWith("http");

              return (
                <Link
                  key={page.path}
                  href={page.path}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 bg-gradient-to-br ${page.gradient} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {page.name}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {page.description}
                      </p>
                    </div>
                    <HiArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

          <div className="relative">
            <FaHeadset className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Still Need Help?</h3>
            <p className="text-blue-100 mb-6 max-w-md mx-auto">
              Our support team is ready to help you find what you&apos;re
              looking for or answer any questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact/support"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all duration-300"
              >
                <FaHeadset className="w-5 h-5" />
                Contact Support
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                <FaHome className="w-5 h-5" />
                Go Home
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-blue-200">
              <a
                href="tel:+211928973996"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <FaPhone className="w-3.5 h-3.5" />
                +211 928 973 996
              </a>
              <a
                href="mailto:info@hypasoftware.com"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <FaEnvelope className="w-3.5 h-3.5" />
                info@hypasoftware.com
              </a>
            </div>
          </div>
        </div>

        {/* Development Debug Info */}
        {process.env.NODE_ENV === "development" && (
          <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-xl text-left">
            <h4 className="text-sm font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
              🔧 Development Info
            </h4>
            <div className="text-xs text-yellow-700 dark:text-yellow-300 space-y-1 font-mono">
              <p>Path: {pathname}</p>
              <p>Internal Link: {isInternalLink ? "Yes" : "No"}</p>
              <p>Suggested Fixes: {suggestedFixes.length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotFoundPage;
