// components/contact/ContactInfo.tsx
import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaBriefcase,
  FaHandshake,
} from "react-icons/fa";
import { HiChevronRight } from "react-icons/hi";

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: FaPhone,
      title: "Call Us",
      details: "+211 928 973 996",
      description: "Mon-Fri from 8AM to 6PM EAT",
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
      description: "Near American Residence, South Sudan",
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  const quickLinks = [
    {
      icon: FaQuestionCircle,
      label: "Support Center",
      href: "/contact/support",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: FaBriefcase,
      label: "Career Opportunities",
      href: "/careers",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: FaHandshake,
      label: "Partnership Inquiries",
      href: "/contact/contact",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Get in Touch
      </h2>

      <div className="space-y-5">
        {contactMethods.map((method, index) => {
          const IconComponent = method.icon;
          return (
            <div key={index} className="flex items-start gap-4">
              <div
                className={`w-12 h-12 bg-gradient-to-br ${method.gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}
              >
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {method.title}
                </h3>
                <p className="text-gray-900 dark:text-white font-medium">
                  {method.details}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {method.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Links */}
      <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Quick Links
        </h3>
        <div className="space-y-2">
          {quickLinks.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <Link
                key={index}
                href={link.href}
                className="flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 transition-all group border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 bg-gradient-to-br ${link.gradient} rounded-lg flex items-center justify-center`}
                  >
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {link.label}
                  </span>
                </div>
                <HiChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
