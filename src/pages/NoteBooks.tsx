import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import notebookProducts from "../data/notebooks";
import ProductPageLayout from "../components/ProductPageLayout";

const Notebooks = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  const updateParam = (k:string,v:string)=>{ searchParams.set(k,v); searchParams.set("page","1"); setSearchParams(searchParams); };

  const categories = ["All","Hardcover","Spiral","Premium","DotGrid","Pocket","Sketch","Planner","Eco","A5","Wire","Custom","Sketch"];
  const productsPerPage = 8;

  const filteredProducts = useMemo(()=>{
    let products=[...notebookProducts];
    if (selectedCategory!=="All") products = products.filter(p=>p.category===selectedCategory);
    if (priceFilter==="Low") products = products.filter(p=>p.price<=300);
    if (priceFilter==="High") products = products.filter(p=>p.price>300);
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
      title="Notebooks & Journals"
      quote="A notebook for every idea — premium paper, durable covers."
      gradient="linear-gradient(to right, #11998e, #38ef7d)"

      products={currentProducts}
      filters={{ categories, selectedCategory, priceFilter, sortBy, updateParam }}
      pagination={{ currentPage, totalPages, onPageChange:(p)=>setSearchParams({ page: String(p) }) }}
    />
  );
};

export default Notebooks;
