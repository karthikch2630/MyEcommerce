import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import tagProducts from "../data/tags";
import ProductPageLayout from "../components/ProductPageLayout";

const Tags = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL values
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
    "Floral",
    "Minimal",
    "Luxury",
    "Eco",
    "Birthday",
    "Wedding",
    "Kids",
    "Handmade",
    "Quotes",
    "Colorful",
    "Premium",
    "Vintage",
  ];

  const productsPerPage = 8;

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let products = [...tagProducts];

    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    if (priceFilter === "Low") products = products.filter((p) => p.price <= 50);
    if (priceFilter === "High") products = products.filter((p) => p.price > 50);

    if (sortBy === "low-high") products.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") products.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") products.sort((a, b) => b.ratings - a.ratings);

    return products;
  }, [selectedCategory, priceFilter, sortBy]);

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfLast - productsPerPage,
    indexOfLast
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <ProductPageLayout
      title="Creative Gift Tags"
      quote="Perfect finishing touch for gifts, parties, events & branding."
      gradient="linear-gradient(to right, #A770EF, #FDB99B)"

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
        onPageChange: (page: number) =>
          setSearchParams({ page: String(page) }),
      }}
    />
  );
};

export default Tags;
