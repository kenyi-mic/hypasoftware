// components/Footer.tsx
import Link from "next/link";
import { FooterSection, SocialLink } from "@/types/footer";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaHeart,
  FaChevronRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

const Footer = () => {
  const footerSections: FooterSection[] = [
    {
      id: "products",
      title: "Products",
      links: [
        {
          id: "hypaedu",
          label: "HypaEDU",
          href: "/projects",
        },
        {
          id: "learning-platform",
          label: "LearnAfrica Platform",
          href: "/projects",
        },
        {
          id: "parent-connect",
          label: "ParentConnect",
          href: "/projects",
        },
        {
          id: "edu-analytics",
          label: "EduAnalytics Suite",
          href: "/projects",
        },
        {
          id: "teacher-assistant",
          label: "Teacher Assistant Pro",
          href: "/projects",
        },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        { id: "about", label: "About Us", href: "/about/who-we-are" },
        { id: "team", label: "Our Team", href: "/about/our-team" },
        { id: "careers", label: "Careers", href: "/careers" },
        { id: "news", label: "News & Updates", href: "/news" },
        { id: "blog", label: "Blog", href: "/blog" },
        { id: "innovations", label: "Innovations", href: "/innovations" },
      ],
    },
    {
      id: "support",
      title: "Support",
      links: [
        { id: "contact", label: "Contact Us", href: "/contact/contact" },
        {
          id: "support-center",
          label: "Support Center",
          href: "/contact/support",
        },
        { id: "documentation", label: "Documentation", href: "/docs" },
        {
          id: "demo",
          label: "Live Demo",
          href: "https://school.hypasoftware.com",
        },
      ],
    },
    {
      id: "legal",
      title: "Legal",
      links: [
        { id: "privacy", label: "Privacy Policy", href: "/privacy" },
        { id: "terms", label: "Terms of Service", href: "/terms" },
        { id: "cookies", label: "Cookie Policy", href: "/cookies" },
        { id: "security", label: "Security", href: "/security" },
      ],
    },
  ];

  const socialLinks: SocialLink[] = [
    {
      id: "facebook",
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100088668729558",
      icon: FaFacebook,
    },
    {
      id: "twitter",
      name: "Twitter",
      href: "https://twitter.com/hypasoftware",
      icon: FaTwitter,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/hypasoftware",
      icon: FaLinkedinIn,
    },
    {
      id: "github",
      name: "GitHub",
      href: "https://github.com/hypasoftware",
      icon: FaGithub,
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative">
        {/* Wave divider top */}
        <div className="absolute top-0 left-0 right-0 rotate-180">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="currentColor"
              className="text-white dark:text-gray-950"
            />
          </svg>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-10">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-5 group">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <div>
                  <span className="text-white font-bold text-xl">
                    Hypasoftware
                  </span>
                </div>
              </Link>

              <p className="text-gray-400 mb-5 max-w-md leading-relaxed text-sm">
                Building innovative educational solutions that make life easier
                for teachers, parents, and learners across Africa. Empowering
                education through technology.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <a
                  href="tel:+211928973996"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm group"
                >
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <FaPhone className="w-4 h-4 text-blue-400" />
                  </div>
                  +211 928 973 996
                </a>
                <a
                  href="mailto:info@hypasoftware.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm group"
                >
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <FaEnvelope className="w-4 h-4 text-purple-400" />
                  </div>
                  info@hypasoftware.com
                </a>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="w-4 h-4 text-green-400" />
                  </div>
                  <span>
                    Tongping Area, Near American Residence
                    <br />
                    Juba, Central Equatoria, South Sudan
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label={social.name}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section) => (
              <div key={section.id}>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                      >
                        <FaChevronRight className="w-2.5 h-2.5 text-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 flex-shrink-0" />
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                          {link.label}
                        </span>
                        {link.href?.startsWith("http") && (
                          <FaExternalLinkAlt className="w-2.5 h-2.5 opacity-50 ml-1" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Subscription */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-lg font-bold text-white mb-2">
                Stay Updated
              </h3>
              <p className="text-gray-400 mb-5 text-sm">
                Subscribe to our newsletter for the latest updates, product
                releases, and insights in educational technology.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 group text-sm"
                >
                  Subscribe
                  <FaPaperPlane className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
              <p className="text-gray-500 text-xs mt-3">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Hypasoftware. All rights reserved.
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <FaHeart className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                  Made for African Education
                </span>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span>All Systems Operational</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
