import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import decorProducts from "../data/decor";
import ProductPageLayout from "../components/ProductPageLayout";

const Decor = () => {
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

  const categories = ["All","Vases","Wall","Lighting","Planters","Tabletop","Frames","Candles","Storage","Art","Fragrance","Textiles"];
  const productsPerPage = 8;

  const filteredProducts = useMemo(() => {
    let products = [...decorProducts];
    if (selectedCategory !== "All") products = products.filter(p => p.category === selectedCategory);
    if (priceFilter === "Low") products = products.filter(p => p.price <= 300);
    if (priceFilter === "High") products = products.filter(p => p.price > 300);
    if (sortBy === "low-high") products.sort((a,b)=>a.price-b.price);
    if (sortBy === "high-low") products.sort((a,b)=>b.price-a.price);
    if (sortBy === "rating") products.sort((a,b)=>b.ratings-a.ratings);
    return products;
  }, [selectedCategory, priceFilter, sortBy]);

  const indexOfLast = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfLast - productsPerPage, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <ProductPageLayout
      title="Home Decor & Accents"
      quote="Handpicked decor to make your spaces feel like home."
      gradient="linear-gradient(to right, #FF7E5F, #FEB47B)" 

      products={currentProducts}
      filters={{ categories, selectedCategory, priceFilter, sortBy, updateParam }}
      pagination={{ currentPage, totalPages, onPageChange: (p)=>setSearchParams({ page: String(p) }) }}
    />
  );
};

export default Decor;
