// components/Header.tsx
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";
import { NavItem } from "@/types/navigation";
import { navigationItems } from "@/lib/data";
import {
  FaSearch,
  FaSignInAlt,
  FaBars,
  FaTimes,
  FaNewspaper,
  FaBlog,
  FaFlask,
  FaHome,
  FaInfoCircle,
  FaUsers,
  FaEnvelope,
  FaProjectDiagram,
  FaBriefcase,
} from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = useCallback((dropdownId: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown(dropdownId);
  }, []);

  const handleMouseLeave = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  }, []);

  const handleLoginClick = useCallback(() => {
    router.push("/login");
  }, [router]);

  const handleSearchOpen = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const handleSearchClose = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const handleMobileMenuOpen = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  const handleMobileMenuClose = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  // Get icon for nav items based on label
  const getNavIcon = (
    label: string,
  ): React.ComponentType<{ className?: string }> => {
    const icons: Record<string, React.ComponentType<{ className?: string }>> = {
      Home: FaHome,
      About: FaInfoCircle,
      Projects: FaProjectDiagram,
      News: FaNewspaper,
      Blog: FaBlog,
      Innovations: FaFlask,
      Careers: FaBriefcase,
      Contact: FaEnvelope,
    };
    return icons[label] || FaHome;
  };

  // Get gradient for dropdown items
  const getDropdownGradient = (label: string): string => {
    const gradients: Record<string, string> = {
      "News & Updates": "from-blue-500 to-cyan-500",
      Blog: "from-purple-500 to-pink-500",
      Innovations: "from-green-500 to-emerald-500",
      "Who We Are": "from-blue-500 to-purple-500",
      "Our Team": "from-purple-500 to-pink-500",
    };
    return gradients[label] || "from-blue-500 to-purple-500";
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const IconComponent = getNavIcon(item.label);

              // Check if item has dropdown
              if ("dropdown" in item && item.dropdown) {
                const dropdownId = item.id;
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(dropdownId)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isScrolled
                          ? "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50"
                          : "text-white hover:bg-white/10"
                      } ${
                        activeDropdown === dropdownId
                          ? isScrolled
                            ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50"
                            : "bg-white/10"
                          : ""
                      }`}
                      aria-expanded={activeDropdown === dropdownId}
                      aria-haspopup="true"
                    >
                      <IconComponent className="w-4 h-4" />
                      {item.label}
                      <HiChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          activeDropdown === dropdownId ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === dropdownId && (
                      <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-fadeIn">
                        <div className="p-2">
                          {item.dropdown.map((dropdownItem) => {
                            const DropdownIcon = getNavIcon(dropdownItem.label);
                            const gradient = getDropdownGradient(
                              dropdownItem.label,
                            );
                            return (
                              <Link
                                key={dropdownItem.id}
                                href={dropdownItem.href}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 group"
                                onClick={() => setActiveDropdown(null)}
                              >
                                <div
                                  className={`w-10 h-10 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                >
                                  <DropdownIcon className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {dropdownItem.label}
                                  </div>
                                  {dropdownItem.description && (
                                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                      {dropdownItem.description}
                                    </div>
                                  )}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              // Regular nav item with href
              return (
                <Link
                  key={item.id}
                  href={"href" in item ? item.href : "#"}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isScrolled
                      ? "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}

            {/* Action Buttons */}
            <div className="flex items-center space-x-1 ml-4 pl-4 border-l border-gray-300/30 dark:border-gray-700/30">
              {/* Search Button */}
              <button
                onClick={handleSearchOpen}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isScrolled
                    ? "text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50"
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Search"
              >
                <FaSearch className="w-5 h-5" />
              </button>

              {/* Login Button */}
              <button
                onClick={handleLoginClick}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isScrolled
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25"
                    : "bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20"
                }`}
                aria-label="Login"
              >
                <FaSignInAlt className="w-4 h-4" />
                <span>Login</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={handleMobileMenuOpen}
            className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
              isScrolled
                ? "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Open menu"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="w-5 h-5" />
            ) : (
              <FaBars className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Search Bar Modal */}
      <SearchBar isOpen={isSearchOpen} onClose={handleSearchClose} />

      {/* Mobile Menu */}
      <MobileMenu
        key={isMobileMenuOpen ? "open" : "closed"}
        isOpen={isMobileMenuOpen}
        onClose={handleMobileMenuClose}
        items={navigationItems}
        onSearchClick={() => {
          setIsMobileMenuOpen(false);
          setIsSearchOpen(true);
        }}
        onLoginClick={handleLoginClick}
      />
    </header>
  );
};

export default Header;
