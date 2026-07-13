// components/MobileMenu.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { NavItem } from "@/types/navigation";
import {
  FaTimes,
  FaSearch,
  FaSignInAlt,
  FaHome,
  FaInfoCircle,
  FaProjectDiagram,
  FaNewspaper,
  FaBriefcase,
  FaEnvelope,
  FaBlog,
  FaFlask,
} from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  onSearchClick: () => void;
  onLoginClick: () => void;
}

const MobileMenu = ({
  isOpen,
  onClose,
  items,
  onSearchClick,
  onLoginClick,
}: MobileMenuProps) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Reset expanded section when menu opens (not in effect)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      // Reset expanded section when menu closes
      // This runs during render, before the return statement
      if (expandedSection !== null) {
        setExpandedSection(null);
      }
    }
  }

  // Handle body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, handleEscape]);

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

  const getDropdownGradient = (label: string): string => {
    const gradients: Record<string, string> = {
      "News & Updates": "from-blue-500 to-cyan-500",
      Blog: "from-purple-500 to-pink-500",
      Innovations: "from-green-500 to-emerald-500",
    };
    return gradients[label] || "from-blue-500 to-purple-500";
  };

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleSearchClick = useCallback(() => {
    onSearchClick();
  }, [onSearchClick]);

  const handleLoginClick = useCallback(() => {
    onLoginClick();
  }, [onLoginClick]);

  const handleToggleSection = useCallback((sectionId: string) => {
    setExpandedSection((prev) => (prev === sectionId ? null : sectionId));
  }, []);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-gray-950 z-50 transform transition-transform duration-300 ease-out lg:hidden shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Menu
            </h2>
            <button
              onClick={handleClose}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Close menu"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            {items.map((item) => {
              const IconComponent = getNavIcon(item.label);
              const itemId = item.id;

              // Check if item has dropdown
              if ("dropdown" in item && item.dropdown) {
                return (
                  <div key={item.id}>
                    <button
                      onClick={() => handleToggleSection(itemId)}
                      className="w-full flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      aria-expanded={expandedSection === itemId}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent className="w-5 h-5 text-blue-500" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <HiChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          expandedSection === itemId ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Submenu */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        expandedSection === itemId
                          ? "max-h-96 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-blue-200 dark:border-blue-800 pl-4">
                        {item.dropdown.map((dropdownItem) => {
                          const DropdownIcon = getNavIcon(dropdownItem.label);
                          const gradient = getDropdownGradient(
                            dropdownItem.label,
                          );
                          return (
                            <Link
                              key={dropdownItem.id}
                              href={dropdownItem.href}
                              onClick={handleClose}
                              className="flex items-center gap-3 p-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <div
                                className={`w-8 h-8 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center flex-shrink-0`}
                              >
                                <DropdownIcon className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <span className="text-sm font-medium">
                                  {dropdownItem.label}
                                </span>
                                {dropdownItem.description && (
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                    {dropdownItem.description}
                                  </p>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              // Regular nav item with href
              return (
                <Link
                  key={item.id}
                  href={"href" in item ? item.href : "#"}
                  onClick={handleClose}
                  className="flex items-center gap-3 p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <IconComponent className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
            <button
              onClick={handleSearchClick}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium"
            >
              <FaSearch className="w-4 h-4" />
              Search
            </button>
            <button
              onClick={handleLoginClick}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-medium"
            >
              <FaSignInAlt className="w-4 h-4" />
              Login
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
