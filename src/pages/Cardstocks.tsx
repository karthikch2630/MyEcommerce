import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import cardstocksProducts from "../data/cardstocks";
import ProductPageLayout from "../components/ProductPageLayout";

const Cardstocks = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const selectedCategory = searchParams.get("category") || "All";
  const priceFilter = searchParams.get("price") || "All";
  const sortBy = searchParams.get("sort") || "";

  const updateParam = (k:string,v:string)=>{ searchParams.set(k,v); searchParams.set("page","1"); setSearchParams(searchParams); };

  const categories = ["All","Matte","Glossy","Shimmer","Eco","Textured","Special","Cotton","Pastel","Double","Metallic","Kraft","Heavy"];
  const productsPerPage = 8;

  const filteredProducts = useMemo(()=>{
    let products=[...cardstocksProducts];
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
      title="Cardstocks & Sheets"
      quote="Premium papers and cardstocks for professional printing."
      gradient="linear-gradient(to right, #36D1DC, #5B86E5)"

      products={currentProducts}
      filters={{ categories, selectedCategory, priceFilter, sortBy, updateParam }}
      pagination={{ currentPage, totalPages, onPageChange:(p)=>setSearchParams({ page: String(p) }) }}
    />
  );
};

export default Cardstocks;
