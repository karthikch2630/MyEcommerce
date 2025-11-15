import type { ProductPageLayoutProps } from "../types/ProductPageLayout";
import FilterSidebar from "./FilterSidebar";
import ProductGrid from "./ProductGrid";
import Pagination from "./Pagination";

const ProductPageLayout: React.FC<ProductPageLayoutProps> = ({
  title,
  quote,
  gradient,
  products,
  filters,
  pagination,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* HERO HEADER */}
      <div className="relative w-full h-48 sm:h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden mb-10 shadow-md">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: gradient }}
        ></div>

        <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-lg">
            {title}
          </h1>

          <p className="text-white/90 text-sm sm:text-base md:text-lg mt-3 max-w-xl drop-shadow-md">
            {quote}
          </p>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6">
        
        {/* SIDEBAR */}
        <FilterSidebar {...filters} />

        {/* PRODUCT GRID + PAGINATION */}
        <div>
          <ProductGrid products={products} />

          {/* NEW PAGINATION COMPONENT */}
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={(page) => {
              pagination.onPageChange(page);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>

      </div>
    </div>
  );
};

export default ProductPageLayout;
