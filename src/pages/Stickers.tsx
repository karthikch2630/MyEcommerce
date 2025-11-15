import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import stickerProducts from "../data/stickers";
import ProductPageLayout from "../components/ProductPageLayout";

const Stickers = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL state
  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  // Update URL params
  const updateParam = (key: string, value: string) => {
    searchParams.set(key, value);
    searchParams.set("page", "1"); // reset page
    setSearchParams(searchParams);
  };

  // Unique categories from sticker data
  const categories = [
    "All",
    "Cartoon",
    "Aesthetic",
    "Quotes",
    "Planner",
    "Floral",
    "Emoji",
    "Luxury",
    "Kids",
    "Festival",
    "Notebook",
    "Minimal",
    "Mixed",
  ];

  const productsPerPage = 8;

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let products = [...stickerProducts];

    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    if (priceFilter === "Low") products = products.filter((p) => p.price <= 150);
    if (priceFilter === "High") products = products.filter((p) => p.price > 150);

    if (sortBy === "low-high") products.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") products.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") products.sort((a, b) => b.ratings - a.ratings);

    return products;
  }, [selectedCategory, priceFilter, sortBy]);

  // Pagination slicing
  const indexOfLast = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfLast - productsPerPage,
    indexOfLast
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <ProductPageLayout
      title="Beautiful & Creative Stickers"
      quote="Decorate your gifts, journals, mobiles, and more with premium stickers."
      gradient="linear-gradient(to right, #F857A6, #FF5858)"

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

export default Stickers;
