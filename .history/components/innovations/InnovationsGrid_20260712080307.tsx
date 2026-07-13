// components/innovations/InnovationsGrid.tsx
import Link from "next/link";
import { Innovation } from "@/types/innovations";
import {
  FaFlask,
  FaCode,
  FaRocket,
  FaStar,
  FaCalendar,
  FaUsers,
  FaExternalLinkAlt,
  FaGithub,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaBrain,
} from "react-icons/fa";
import { MdScience } from "react-icons/md";
import { HiArrowRight } from "react-icons/hi";

interface InnovationsGridProps {
  featuredInnovations: Innovation[];
  regularInnovations: Innovation[];
}

const InnovationsGrid = ({
  featuredInnovations,
  regularInnovations,
}: InnovationsGridProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "research":
        return {
          icon: FaFlask,
          label: "Research",
          gradient: "from-yellow-500 to-orange-500",
          bgGradient: "from-yellow-500/10 to-orange-500/10",
          textColor: "text-yellow-600 dark:text-yellow-400",
          badgeBg:
            "bg-yellow-100 dark:bg-yellow-950/50 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800",
        };
      case "development":
        return {
          icon: FaCode,
          label: "Development",
          gradient: "from-blue-500 to-cyan-500",
          bgGradient: "from-blue-500/10 to-cyan-500/10",
          textColor: "text-blue-600 dark:text-blue-400",
          badgeBg:
            "bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
        };
      case "beta":
        return {
          icon: MdScience,
          label: "Beta",
          gradient: "from-purple-500 to-pink-500",
          bgGradient: "from-purple-500/10 to-pink-500/10",
          textColor: "text-purple-600 dark:text-purple-400",
          badgeBg:
            "bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
        };
      case "launched":
        return {
          icon: FaRocket,
          label: "Launched",
          gradient: "from-green-500 to-emerald-500",
          bgGradient: "from-green-500/10 to-emerald-500/10",
          textColor: "text-green-600 dark:text-green-400",
          badgeBg:
            "bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800",
        };
      default:
        return {
          icon: FaCheckCircle,
          label: status,
          gradient: "from-gray-500 to-gray-600",
          bgGradient: "from-gray-500/10 to-gray-600/10",
          textColor: "text-gray-600 dark:text-gray-400",
          badgeBg:
            "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700",
        };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  if (featuredInnovations.length === 0 && regularInnovations.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaFlask className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          No innovations found
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Try adjusting your search or filter criteria
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Featured Innovations */}
      {featuredInnovations.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FaStar className="w-6 h-6 text-yellow-500" />
            Featured Innovations
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {featuredInnovations.map((innovation) => {
              const statusConfig = getStatusConfig(innovation.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div
                  key={innovation.id}
                  className="group bg-white dark:bg-gray-950 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
                >
                  {/* Card Header */}
                  <div
                    className={`relative h-52 bg-gradient-to-br ${statusConfig.gradient} overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <StatusIcon className="w-20 h-20 text-white/30 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-sm ${statusConfig.badgeBg}`}
                      >
                        <StatusIcon className="w-3 h-3 inline mr-1" />
                        {statusConfig.label}
                      </span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full flex items-center gap-1">
                        <FaStar className="w-3 h-3" />
                        Featured
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {innovation.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {innovation.excerpt}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {innovation.technologies
                          .slice(0, 4)
                          .map((tech, index) => (
                            <span
                              key={index}
                              className="px-2.5 py-1 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 text-blue-700 dark:text-blue-300 text-xs rounded-full border border-blue-200 dark:border-blue-800"
                            >
                              {tech}
                            </span>
                          ))}
                        {innovation.technologies.length > 4 && (
                          <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                            +{innovation.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Impact & Timeline */}
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-3 text-center">
                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400 flex items-center justify-center gap-1">
                          <FaUsers className="w-4 h-4" />
                          {innovation.impact.students.toLocaleString()}+
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          Students Impacted
                        </div>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-3 text-center">
                        <div className="text-lg font-bold text-purple-600 dark:text-purple-400 flex items-center justify-center gap-1">
                          <FaCalendar className="w-4 h-4" />
                          {formatDate(innovation.timeline.start)}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          Started
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/innovations/${innovation.slug}`}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                      >
                        Learn More
                        <HiArrowRight className="w-4 h-4" />
                      </Link>
                      {innovation.demoUrl && (
                        <Link
                          href={innovation.demoUrl}
                          className="flex items-center gap-2 px-5 py-2.5 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-300"
                        >
                          <FaExternalLinkAlt className="w-4 h-4" />
                          Live Demo
                        </Link>
                      )}
                      {innovation.githubUrl && (
                        <a
                          href={innovation.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-5 py-2.5 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-300"
                        >
                          <FaGithub className="w-4 h-4" />
                          View Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Regular Innovations */}
      {regularInnovations.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FaFlask className="w-6 h-6 text-purple-500" />
            All Innovations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularInnovations.map((innovation) => {
              const statusConfig = getStatusConfig(innovation.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div
                  key={innovation.id}
                  className="group bg-white dark:bg-gray-950 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
                >
                  {/* Card Header */}
                  <div
                    className={`relative h-40 bg-gradient-to-br ${statusConfig.gradient} overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <StatusIcon className="w-16 h-16 text-white/30 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${statusConfig.badgeBg}`}
                      >
                        <StatusIcon className="w-3 h-3 inline mr-1" />
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      {innovation.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2 leading-relaxed">
                      {innovation.excerpt}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {innovation.technologies
                        .slice(0, 3)
                        .map((tech, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      {innovation.technologies.length > 3 && (
                        <span className="px-2 py-0.5 text-gray-400 text-xs">
                          +{innovation.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Timeline & Action */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <FaCalendar className="w-3 h-3" />
                        {formatDate(innovation.timeline.start)}
                      </div>
                      <Link
                        href={`/innovations/${innovation.slug}`}
                        className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:gap-2 transition-all"
                      >
                        Details
                        <FaArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default InnovationsGrid;
