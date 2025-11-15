import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import paperPatternProducts from "../data/paperPattern";
import ProductPageLayout from "../components/ProductPageLayout";

const PaperPattern = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  const updateParam = (k:string,v:string)=>{ searchParams.set(k,v); searchParams.set("page","1"); setSearchParams(searchParams); };

  const categories = ["All","Geometric","Floral","Vintage","Minimal","Watercolor","Kids","Metallic","Dots","Stripes","Abstract","Festival","Eco"];
  const productsPerPage = 8;

  const filteredProducts = useMemo(()=>{
    let products=[...paperPatternProducts];
    if (selectedCategory!=="All") products = products.filter(p=>p.category===selectedCategory);
    if (priceFilter==="Low") products = products.filter(p=>p.price<=120);
    if (priceFilter==="High") products = products.filter(p=>p.price>120);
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
      title="Decorative Paper & Patterns"
      quote="High-quality patterns for packaging, crafts and print."
      gradient="linear-gradient(to right, #FF512F, #DD2476)"

      products={currentProducts}
      filters={{ categories, selectedCategory, priceFilter, sortBy, updateParam }}
      pagination={{ currentPage, totalPages, onPageChange:(p)=>setSearchParams({ page: String(p) }) }}
    />
  );
};

export default PaperPattern;
