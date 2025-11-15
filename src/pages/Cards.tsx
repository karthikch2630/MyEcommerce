import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import cardProducts from "../data/cards";
import ProductPageLayout from "../components/ProductPageLayout";

const Cards = () => {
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

  const categories = ["All", "Floral", "Birthday", "Wedding", "Luxury", "Kids", "Handmade"];

  const productsPerPage = 8;

  const filteredProducts = useMemo(() => {
    let products = [...cardProducts];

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
      title="Beautiful Greeting & Invitation Cards"
      quote="Express your feelings with beautifully crafted designer cards."
      gradient="linear-gradient(to right, #7F7FD5, #86A8E7, #91EAE4)"  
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

export default Cards;
