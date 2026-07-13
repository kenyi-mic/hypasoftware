// components/blog/BlogCard.tsx
import Link from "next/link";
import Image from "next/image";
import { BlogPost } from "@/types/blog";
import {
  FaCalendar,
  FaClock,
  FaUser,
  FaArrowRight,
  FaStar,
  FaTag,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

const BlogCard = ({ post, featured = false }: BlogCardProps) => {
  const getCategoryGradient = (category: string) => {
    switch (category) {
      case "innovation":
        return "from-purple-500 to-pink-500";
      case "case-study":
        return "from-green-500 to-emerald-500";
      case "technology":
        return "from-orange-500 to-red-500";
      case "insights":
        return "from-blue-500 to-cyan-500";
      case "growth":
        return "from-indigo-500 to-violet-500";
      default:
        return "from-blue-500 to-purple-500";
    }
  };

  if (featured) {
    return (
      <div className="group relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="relative grid lg:grid-cols-2 gap-8 p-8 lg:p-10 items-center">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                <FaStar className="w-3 h-3 text-yellow-400" />
                <span className="text-sm text-white font-medium">
                  Featured Article
                </span>
              </span>
              <span
                className={`px-3 py-1 bg-gradient-to-r ${getCategoryGradient(
                  post.category,
                )} text-white text-xs font-semibold rounded-full`}
              >
                {post.category}
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
              {post.title}
            </h2>

            <p className="text-lg text-blue-100 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-blue-200">
              <span className="flex items-center gap-2">
                <FaUser className="w-4 h-4" />
                {post.author.name}
              </span>
              <span className="flex items-center gap-2">
                <FaCalendar className="w-4 h-4" />
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2">
                <FaClock className="w-4 h-4" />
                {post.readTime} min read
              </span>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all duration-300 group/btn"
            >
              Read Full Article
              <HiArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm">
            <div className="absolute inset-0 flex items-center justify-center">
              <FaTag className="w-24 h-24 text-white/20" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="group bg-white dark:bg-gray-950 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 dark:border-gray-800">
      {/* Card Image */}
      <div className="relative h-48 overflow-hidden">
        <div
          className={`w-full h-full bg-gradient-to-br ${getCategoryGradient(
            post.category,
          )} flex items-center justify-center`}
        >
          <FaTag className="w-16 h-16 text-white/30 group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 bg-gradient-to-r ${getCategoryGradient(
              post.category,
            )} text-white text-xs font-semibold rounded-full`}
          >
            {post.category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <FaCalendar className="w-3 h-3" />
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <FaClock className="w-3 h-3" />
            {post.readTime} min read
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FaUser className="w-3 h-3" />
            {post.author.name}
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:gap-2 transition-all"
          >
            Read More
            <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 dark:border-gray-800">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
