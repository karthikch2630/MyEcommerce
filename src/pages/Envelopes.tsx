import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import envelopeProducts from "../data/envelopes";
import ProductPageLayout from "../components/ProductPageLayout";

const Envelopes = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  const updateParam = (key: string, value: string) => {
    searchParams.set(key, value);
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  };

  const categories = [
    "All",
    "Luxury",
    "Premium",
    "Kids",
    "Handmade",
    "Eco",
    "Colorful",
    "Wedding",
  ];

  const productsPerPage = 8;

  const filteredProducts = useMemo(() => {
    let products = [...envelopeProducts];

    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    if (priceFilter === "Low") products = products.filter((p) => p.price <= 200);
    if (priceFilter === "High") products = products.filter((p) => p.price > 200);

    if (sortBy === "low-high") products.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") products.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") products.sort((a, b) => b.ratings - a.ratings);

    return products;
  }, [selectedCategory, priceFilter, sortBy]);

  const indexOfLast = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfLast - productsPerPage, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <ProductPageLayout
      title="Premium Handmade Envelopes"
      quote="Add elegance to your moments with beautifully crafted envelopes."
      gradient="linear-gradient(to right, #EF629F, #EECDA3)"

      products={currentProducts}

      filters={{
        categories,
        selectedCategory,
        priceFilter,
        sortBy,
        updateParam,
      }}

      pagination={{
        currentPage,
        totalPages,
        onPageChange: (page) => setSearchParams({ page: String(page) }),
      }}
    />
  );
};

export default Envelopes;
