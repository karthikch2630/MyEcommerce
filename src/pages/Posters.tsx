import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import posterProducts from "../data/posters";
import ProductPageLayout from "../components/ProductPageLayout";

const Posters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  const updateParam = (k:string,v:string)=>{ searchParams.set(k,v); searchParams.set("page","1"); setSearchParams(searchParams); };

  const categories = ["All","Minimal","Quotes","Abstract","Retro","Nature","Movie","Kids","Typography","Festival","Travel","Custom","Limited"];
  const productsPerPage = 8;

  const filteredProducts = useMemo(()=>{
    let products=[...posterProducts];
    if (selectedCategory!=="All") products = products.filter(p=>p.category===selectedCategory);
    if (priceFilter==="Low") products = products.filter(p=>p.price<=400);
    if (priceFilter==="High") products = products.filter(p=>p.price>400);
    if (sortBy==="low-high") products.sort((a,b)=>a.price-b.price);
    if (sortBy==="high-low") products.sort((a,b)=>b.price-a.price);
    if (sortBy==="rating") products.sort((a,b)=>b.ratings-a.ratings);
    return products;
  },[selectedCategory,priceFilter,sortBy]);

  const indexOfLast = currentPage * productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfLast-productsPerPage,indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <ProductPageLayout
      title="Art & Poster Prints"
      quote="Bold prints and art pieces to decorate your walls."
      gradient="linear-gradient(to right, #ffafbd, #ffc3a0)"

      products={currentProducts}
      filters={{ categories, selectedCategory, priceFilter, sortBy, updateParam }}
      pagination={{ currentPage, totalPages, onPageChange:(p)=>setSearchParams({ page: String(p) }) }}
    />
  );
};

export default Posters;
