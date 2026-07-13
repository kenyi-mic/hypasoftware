// components/blog/BlogGrid.tsx
import { BlogPost } from "@/types/blog";
import BlogCard from "./BlocgCard";

interface BlogGridProps {
  posts: BlogPost[];
  featuredPost?: BlogPost;
}

const BlogGrid = ({ posts, featuredPost }: BlogGridProps) => {
  return (
    <div className="space-y-8">
      {/* Featured Post */}
      {featuredPost && (
        <div className="mb-8">
          <BlogCard post={featuredPost} featured />
        </div>
      )}

      {/* Posts Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {posts
          .filter((post) => !post.featured)
          .map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
      </div>

      {/* Empty State */}
      {posts.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            No articles found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default BlogGrid;
