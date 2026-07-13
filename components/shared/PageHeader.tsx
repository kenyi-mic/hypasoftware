// components/shared/PageHeader.tsx
import {
  FaRocket,
  FaUsers,
  FaFlask,
  FaCheckCircle,
  FaStar,
  FaLightbulb,
  FaChartBar,
  FaGlobeAfrica,
} from "react-icons/fa";

interface PageHeaderProps {
  badge?: string;
  badgeIcon?: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description?: string;
  stats?: Array<{
    number: string;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
  }>;
}

const defaultStatIcons = [
  FaRocket,
  FaUsers,
  FaChartBar,
  FaCheckCircle,
  FaLightbulb,
  FaGlobeAfrica,
  FaFlask,
  FaStar,
];

const PageHeader = ({
  badge,
  badgeIcon: BadgeIcon,
  title,
  subtitle,
  description,
  stats,
}: PageHeaderProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          {badge && (
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-blue-500/10 backdrop-blur-sm rounded-full border border-blue-500/20 mb-8">
              {BadgeIcon ? (
                <BadgeIcon className="w-4 h-4 text-blue-400" />
              ) : (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
              )}
              <span className="text-sm text-blue-200 font-medium">{badge}</span>
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
            {title.split(" ").map((word, index, array) => {
              // Highlight specific words or the last word with gradient
              const highlightWords = [
                "Hypasoftware",
                "HypaEDU",
                "Africa",
                "Team",
                "Projects",
                "Blog",
                "Innovations",
                "Lab",
                "Education",
              ];
              const shouldHighlight = highlightWords.includes(word);

              if (shouldHighlight) {
                return (
                  <span key={index}>
                    {index > 0 && " "}
                    <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {word}
                    </span>
                  </span>
                );
              }
              return (
                <span key={index}>
                  {index > 0 && " "}
                  {word}
                </span>
              );
            })}
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-6">
            {subtitle}
          </p>

          {/* Description */}
          {description && (
            <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
              {description}
            </p>
          )}

          {/* Stats Section */}
          {stats && stats.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 max-w-3xl mx-auto">
              {stats.map((stat, index) => {
                const IconComponent =
                  stat.icon ||
                  defaultStatIcons[index % defaultStatIcons.length];
                return (
                  <div
                    key={index}
                    className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 sm:p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10"
                  >
                    {/* Icon */}
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                    </div>

                    {/* Number */}
                    <div className="text-2xl sm:text-3xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>

                    {/* Label */}
                    <div className="text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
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
    </section>
  );
};

export default PageHeader;
