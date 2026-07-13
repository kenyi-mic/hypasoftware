// components/blog/BlogSidebar.tsx
import Link from "next/link";
import { BlogCategory, BlogPost } from "@/types/blog";
import {
  FaFire,
  FaClock,
  FaTags,
  FaRss,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

interface BlogSidebarProps {
  categories: BlogCategory[];
  popularPosts: BlogPost[];
}

const BlogSidebar = ({ categories, popularPosts }: BlogSidebarProps) => {
  return (
    <div className="space-y-6">
      {/* Popular Posts */}
      <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <FaFire className="w-5 h-5 text-orange-500" />
          Popular Articles
        </h3>
        <div className="space-y-4">
          {popularPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block group"
            >
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 mb-1">
                {post.title}
              </h4>
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <FaClock className="w-3 h-3" />
                <span>{post.readTime} min read</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <FaTags className="w-5 h-5 text-purple-500" />
          Categories
        </h3>
        <div className="space-y-2">
          {categories
            .filter((cat) => cat.id !== "all")
            .map((category) => (
              <Link
                key={category.id}
                href={`/blog?category=${category.id}`}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${category.color}`} />
                  <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </span>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </Link>
            ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="relative">
          <FaEnvelope className="w-8 h-8 text-white/80 mb-3" />
          <h3 className="text-lg font-bold mb-2">Stay Updated</h3>
          <p className="text-sm text-blue-100 mb-4">
            Get the latest articles and insights delivered to your inbox.
          </p>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="w-full px-4 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-sm flex items-center justify-center gap-2 group">
              Subscribe
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* RSS Feed */}
      <Link
        href="/rss"
        className="flex items-center justify-center gap-2 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <FaRss className="w-4 h-4 text-orange-500" />
        <span className="text-sm font-medium">Subscribe via RSS</span>
      </Link>
    </div>
  );
};

export default BlogSidebar;
