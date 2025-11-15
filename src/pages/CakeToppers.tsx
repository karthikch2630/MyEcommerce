import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import caketopperProducts from "../data/caketoppers";
import ProductPageLayout from "../components/ProductPageLayout";

const CakeToppers = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  const updateParam = (k:string,v:string)=>{ searchParams.set(k,v); searchParams.set("page","1"); setSearchParams(searchParams); };

  const categories = ["All","Birthday","Wedding","Party","Custom","Figurine","Luxury","Numbers","Floral","Kids","Minimal","Premium","Metallic"];
  const productsPerPage = 8;

  const filteredProducts = useMemo(()=>{
    let products=[...caketopperProducts];
    if (selectedCategory!=="All") products = products.filter(p=>p.category===selectedCategory);
    if (priceFilter==="Low") products = products.filter(p=>p.price<=250);
    if (priceFilter==="High") products = products.filter(p=>p.price>250);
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
      title="Cake Toppers & Party Picks"
      quote="Top your cakes with style — toppers for every celebration."
      gradient="linear-gradient(to right, #f7971e, #ffd200)"

      products={currentProducts}
      filters={{ categories, selectedCategory, priceFilter, sortBy, updateParam }}
      pagination={{ currentPage, totalPages, onPageChange:(p)=>setSearchParams({ page: String(p) }) }}
    />
  );
};

export default CakeToppers;
