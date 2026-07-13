// components/innovations/InnovationsFilters.tsx
import { InnovationCategory } from "@/types/innovations";
import { FaSearch, FaTimes, FaSortAmountDown, FaFilter } from "react-icons/fa";
import { IconType } from "react-icons";

interface StatusOption {
  id: string;
  name: string;
  color: string;
  icon: IconType;
}

interface InnovationsFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: string;
  onSortChange: (sort: string) => void;
  categories: InnovationCategory[];
  statusOptions: StatusOption[];
  totalInnovations: number;
}

const InnovationsFilters = ({
  activeCategory,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  categories,
  statusOptions,
  totalInnovations,
}: InnovationsFiltersProps) => {
  return (
    <div className="space-y-6 mb-8">
      {/* Search and Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search innovations..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-12 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <FaSortAmountDown className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value)}
            className="pl-10 pr-8 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-900 dark:text-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="featured">Featured First</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800"
              }`}
            >
              <IconComponent className="w-4 h-4" />
              {category.name}
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  activeCategory === category.id
                    ? "bg-white/20 text-white"
                    : "bg-gray-200 dark:bg-gray-800"
                }`}
              >
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Status Filter */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide mb-4 flex items-center gap-2">
          <FaFilter className="w-4 h-4 text-blue-500" />
          Project Status
        </h3>
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((status) => {
            const IconComponent = status.icon;
            return (
              <button
                key={status.id}
                onClick={() => onStatusChange(status.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  statusFilter === status.id
                    ? `${status.color} text-white shadow-lg`
                    : "bg-white dark:bg-gray-950 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800"
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {status.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-500 dark:text-gray-400">
        Showing {totalInnovations}{" "}
        {totalInnovations === 1 ? "innovation" : "innovations"}
      </div>
    </div>
  );
};

export default InnovationsFilters;
