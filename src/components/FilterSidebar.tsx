import type { FilterSidebarProps } from "../types/Filters";

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  categories,
  selectedCategory,
  priceFilter,
  sortBy,
  updateParam,
}) => {
  return (
    <aside className="hidden md:block bg-white border rounded-xl p-4 h-max sticky top-24">

      {/* Categories */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-gray-800 mb-2">Categories</h2>

        <div className="flex flex-col gap-2">
          {categories.map((cat: string) => (
            <button
              key={cat}
              onClick={() => updateParam("category", cat)}
              className={`py-2 px-3 rounded-lg text-xs border transition
                ${
                  selectedCategory === cat
                    ? "bg-red-600 text-white border-red-600"
                    : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-gray-800 mb-2">Price Range</h2>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => updateParam("price", "Low")}
            className={`py-2 px-3 rounded-lg text-xs border transition
              ${
                priceFilter === "Low"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
          >
            Below ₹200
          </button>

          <button
            onClick={() => updateParam("price", "High")}
            className={`py-2 px-3 rounded-lg text-xs border transition
              ${
                priceFilter === "High"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
          >
            Above ₹200
          </button>
        </div>
      </div>

      {/* Sort Filter */}
      <div>
        <h2 className="text-sm font-semibold text-gray-800 mb-2">Sort By</h2>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => updateParam("sort", "low-high")}
            className={`py-2 px-3 rounded-lg text-xs border transition
              ${
                sortBy === "low-high"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
          >
            Price: Low → High
          </button>

          <button
            onClick={() => updateParam("sort", "high-low")}
            className={`py-2 px-3 rounded-lg text-xs border transition
              ${
                sortBy === "high-low"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
          >
            Price: High → Low
          </button>

          <button
            onClick={() => updateParam("sort", "rating")}
            className={`py-2 px-3 rounded-lg text-xs border transition
              ${
                sortBy === "rating"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
          >
            Rating
          </button>
        </div>
      </div>

    </aside>
  );
};

export default FilterSidebar;
