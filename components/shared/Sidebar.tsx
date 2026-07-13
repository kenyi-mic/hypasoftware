// components/shared/Sidebar.tsx
import Link from "next/link";
import { ReactNode } from "react";
import {
  FaEnvelope,
  FaChartBar,
  FaTags,
  FaRocket,
  FaHandshake,
  FaChevronRight,
  FaList,
  FaPaperPlane,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

// Type definitions
interface NewsletterContent {
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
}

interface StatsItem {
  label: string;
  value: string | number;
  icon?: React.ComponentType<{ className?: string }>;
}

interface StatsContent {
  title: string;
  items: StatsItem[];
}

interface CategoryItem {
  name: string;
  count: number;
  color?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface CategoriesContent {
  title: string;
  items: CategoryItem[];
}

interface TagsContent {
  title: string;
  items: string[];
}

interface CTAContent {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface PartnersContent {
  title: string;
  items: string[];
}

type SidebarContent =
  | { type: "newsletter"; content: NewsletterContent }
  | { type: "stats"; content: StatsContent }
  | { type: "categories"; content: CategoriesContent }
  | { type: "tags"; content: TagsContent }
  | { type: "cta"; content: CTAContent }
  | { type: "partners"; content: PartnersContent };

interface SidebarProps {
  sections: SidebarContent[];
}

// Individual section components for better separation
const NewsletterSection = ({ content }: { content: NewsletterContent }) => (
  <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-6 text-white overflow-hidden">
    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

    <div className="relative">
      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
        <FaEnvelope className="w-5 h-5 text-white" />
      </div>
      <h3 className="font-bold text-lg mb-2">{content.title}</h3>
      <p className="text-blue-100 text-sm mb-4 leading-relaxed">
        {content.description}
      </p>
      <div className="space-y-2">
        <input
          type="email"
          placeholder={content.placeholder}
          className="w-full px-4 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
          required
        />
        <button
          type="submit"
          className="w-full px-4 py-2.5 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-lg hover:shadow-white/20 transition-all duration-300 text-sm flex items-center justify-center gap-2 group"
        >
          {content.buttonText}
          <FaPaperPlane className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </div>
);

const StatsSection = ({ content }: { content: StatsContent }) => (
  <div className="bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
    <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
        <FaChartBar className="w-4 h-4 text-white" />
      </div>
      {content.title}
    </h3>
    <div className="space-y-3">
      {content.items.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center py-2.5 px-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors group"
        >
          <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
            {item.icon && <item.icon className="w-4 h-4 text-blue-500" />}
            {item.label}
          </span>
          <span className="font-bold text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full text-sm group-hover:bg-blue-100 dark:group-hover:bg-blue-950/50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const CategoriesSection = ({ content }: { content: CategoriesContent }) => (
  <div className="bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
    <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
        <FaList className="w-4 h-4 text-white" />
      </div>
      {content.title}
    </h3>
    <div className="space-y-1">
      {content.items.map((item, index) => (
        <Link
          key={index}
          href={`/blog?category=${item.name.toLowerCase()}`}
          className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all group"
        >
          <div className="flex items-center gap-3">
            {item.icon ? (
              <item.icon className="w-4 h-4 text-blue-500" />
            ) : (
              <span
                className={`w-2 h-2 rounded-full ${
                  item.color || "bg-blue-500"
                }`}
              />
            )}
            <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {item.name}
            </span>
          </div>
          <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full group-hover:bg-blue-100 dark:group-hover:bg-blue-950/50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {item.count}
          </span>
        </Link>
      ))}
    </div>
  </div>
);

const TagsSection = ({ content }: { content: TagsContent }) => (
  <div className="bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
    <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
        <FaTags className="w-4 h-4 text-white" />
      </div>
      {content.title}
    </h3>
    <div className="flex flex-wrap gap-2">
      {content.items.map((tag, index) => (
        <span
          key={index}
          className="px-3 py-1.5 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-full border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-950/50 dark:hover:to-purple-950/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all cursor-pointer"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const CTASection = ({ content }: { content: CTAContent }) => (
  <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white overflow-hidden group">
    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
    <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

    <div className="relative">
      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
        {content.icon ? (
          <content.icon className="w-5 h-5 text-white" />
        ) : (
          <FaRocket className="w-5 h-5 text-white" />
        )}
      </div>
      <h3 className="font-bold text-lg mb-2">{content.title}</h3>
      <p className="text-blue-100 text-sm mb-4 leading-relaxed">
        {content.description}
      </p>
      <Link
        href={content.buttonLink}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all duration-300 text-sm group/btn"
      >
        {content.buttonText}
        <HiArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </Link>
    </div>
  </div>
);

const PartnersSection = ({ content }: { content: PartnersContent }) => (
  <div className="bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
    <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
        <FaHandshake className="w-4 h-4 text-white" />
      </div>
      {content.title}
    </h3>
    <div className="space-y-2">
      {content.items.map((partner, index) => (
        <div
          key={index}
          className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors text-sm text-gray-600 dark:text-gray-400"
        >
          <FaChevronRight className="w-3 h-3 text-blue-500 flex-shrink-0" />
          {partner}
        </div>
      ))}
    </div>
  </div>
);

// Main component with proper type narrowing
const Sidebar = ({ sections }: SidebarProps): ReactNode => {
  const renderSection = (section: SidebarContent) => {
    switch (section.type) {
      case "newsletter":
        return <NewsletterSection content={section.content} />;

      case "stats":
        return <StatsSection content={section.content} />;

      case "categories":
        return <CategoriesSection content={section.content} />;

      case "tags":
        return <TagsSection content={section.content} />;

      case "cta":
        return <CTASection content={section.content} />;

      case "partners":
        return <PartnersSection content={section.content} />;

      default:
        const _exhaustiveCheck: never = section;
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <div key={index}>{renderSection(section)}</div>
      ))}
    </div>
  );
};

export default Sidebar;
