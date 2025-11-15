import { Link } from "react-router-dom";
import type { ProductGridProps } from "../types/ProductGridProps";

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Link key={product._id} to={`/product/${product._id}`}>
          <div className="group bg-white rounded-xl border overflow-hidden hover:shadow-md transform hover:scale-[1.02] transition-all">
            <div className="w-full h-60 overflow-hidden">
              <img
                src={product.images[0].url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition"
              />
            </div>

            <div className="p-4 text-center">
              <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                {product.name}
              </h3>

              <p className="text-red-600 font-bold text-lg mt-1">
                ₹{product.price}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductGrid;
