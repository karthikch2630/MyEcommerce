import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

// ------------------ STATIC PRODUCTS ------------------
const envelopeProducts = [
    { _id: "1", name: "Luxury Golden Foil Envelope", price: 199, ratings: 4.8, images: [{ url: "/Best-Sellers/envelope4.webp" }], category: "Luxury" },
    { _id: "2", name: "Floral Premium Envelope", price: 179, ratings: 4.6, images: [{ url: "/Best-Sellers/envelope3.webp" }], category: "Premium" },
    { _id: "3", name: "Kids Cartoon Envelope", price: 129, ratings: 4.9, images: [{ url: "/Best-Sellers/envelope12.webp" }], category: "Kids" },
    { _id: "4", name: "Handmade Decorative Envelope", price: 299, ratings: 4.7, images: [{ url: "/Best-Sellers/envelope8.webp" }], category: "Handmade" },
    { _id: "5", name: "Vintage Pattern Envelope", price: 159, ratings: 4.5, images: [{ url: "/Best-Sellers/envelope6.webp" }], category: "Premium" },
    { _id: "6", name: "Metallic Shimmer Envelope", price: 229, ratings: 4.8, images: [{ url: "/Best-Sellers/envelope7.webp" }], category: "Luxury" },
    { _id: "7", name: "Pastel Pink Envelope", price: 219, ratings: 4.7, images: [{ url: "/Best-Sellers/envelope9.webp" }], category: "Premium" },
    { _id: "8", name: "Eco-Friendly Kraft Envelope", price: 129, ratings: 4.4, images: [{ url: "/Best-Sellers/envelope12.webp" }], category: "Eco" },
    { _id: "9", name: "Luxury Royal Envelope", price: 349, ratings: 4.9, images: [{ url: "/Best-Sellers/envelope10.webp" }], category: "Luxury" },
    { _id: "10", name: "Minimal White Envelope", price: 149, ratings: 4.3, images: [{ url: "/Best-Sellers/envelope1.jpg" }], category: "Premium" },
    { _id: "11", name: "Color–Splash Envelope", price: 249, ratings: 4.6, images: [{ url: "/Best-Sellers/envelope5.webp" }], category: "Colorful" },
    { _id: "12", name: "Elegant Wedding Envelope", price: 259, ratings: 4.8, images: [{ url: "/Best-Sellers/envelope11.webp" }], category: "Wedding" },
];

// -------------------------------- ENVELOPE PAGE --------------------------------
const EnvelopePage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [showFilters, setShowFilters] = useState(false); // mobile filter toggle

    const currentPage = Number(searchParams.get("page")) || 1;
    const selectedCategory = searchParams.get("category") || "All";
    const priceFilter = searchParams.get("price") || "All";
    const sortBy = searchParams.get("sort") || "";

    const categories = ["All", "Luxury", "Premium", "Kids", "Handmade", "Eco", "Colorful", "Wedding"];
    const productsPerPage = 8;

    React.useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [currentPage]);

    const updateParam = (key: string, value: string) => {
        searchParams.set(key, value);
        searchParams.set("page", "1");
        setSearchParams(searchParams);
    };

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
        <div className="max-w-7xl mx-auto px-4 py-10">

            {/* ---------------- HERO HEADER SECTION ---------------- */}
            <div className="relative w-full h-48 sm:h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden mb-10 shadow-md">

                {/* Gradient Background */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: "#EECDA3",
                        backgroundImage:
                            "linear-gradient(to right, #EF629F, #EECDA3)",
                    }}
                ></div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">

                    <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-lg">
                        Premium Handmade Envelopes
                    </h1>

                    <p className="text-white/90 text-sm sm:text-base md:text-lg mt-3 max-w-xl drop-shadow-md">
                        “Add elegance to your moments with beautifully crafted envelopes.”
                    </p>

                </div>
            </div>



            {/* ---------- MOBILE FILTER BUTTON ---------- */}
            <div className="md:hidden mb-4">
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full py-3 rounded-lg bg-red-600 text-white text-sm font-semibold shadow-md"
                >
                    {showFilters ? "Hide Filters" : "Show Filters"}
                </button>

                {/* MOBILE COLLAPSIBLE FILTER PANEL */}
                {showFilters && (
                    <div className="mt-4 bg-white border rounded-xl p-4 shadow-sm">

                        {/* Category */}
                        <div className="mb-4">
                            <h2 className="text-xs font-semibold text-gray-800 mb-2">Categories</h2>
                            <div className="grid grid-cols-2 gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => updateParam("category", cat)}
                                        className={`px-3 py-2 rounded-lg text-xs border
                      ${selectedCategory === cat
                                                ? "bg-red-600 text-white border-red-600"
                                                : "bg-gray-100 text-gray-700 border-gray-300"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price */}
                        <div className="mb-4">
                            <h2 className="text-xs font-semibold text-gray-800 mb-2">Price Range</h2>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => updateParam("price", "Low")}
                                    className={`px-3 py-2 rounded-lg text-xs border
                      ${priceFilter === "Low"
                                            ? "bg-red-600 text-white border-red-600"
                                            : "bg-gray-100 text-gray-700 border-gray-300"
                                        }`}
                                >
                                    Below ₹200
                                </button>
                                <button
                                    onClick={() => updateParam("price", "High")}
                                    className={`px-3 py-2 rounded-lg text-xs border
                      ${priceFilter === "High"
                                            ? "bg-red-600 text-white border-red-600"
                                            : "bg-gray-100 text-gray-700 border-gray-300"
                                        }`}
                                >
                                    Above ₹200
                                </button>
                            </div>
                        </div>

                        {/* Sort */}
                        <div>
                            <h2 className="text-xs font-semibold text-gray-800 mb-2">Sort By</h2>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => updateParam("sort", "low-high")}
                                    className={`px-3 py-2 rounded-lg text-xs border
                      ${sortBy === "low-high"
                                            ? "bg-red-600 text-white border-red-600"
                                            : "bg-gray-100 text-gray-700 border-gray-300"
                                        }`}
                                >
                                    Price: Low → High
                                </button>

                                <button
                                    onClick={() => updateParam("sort", "high-low")}
                                    className={`px-3 py-2 rounded-lg text-xs border
                      ${sortBy === "high-low"
                                            ? "bg-red-600 text-white border-red-600"
                                            : "bg-gray-100 text-gray-700 border-gray-300"
                                        }`}
                                >
                                    Price: High → Low
                                </button>

                                <button
                                    onClick={() => updateParam("sort", "rating")}
                                    className={`px-3 py-2 rounded-lg text-xs border
                      ${sortBy === "rating"
                                            ? "bg-red-600 text-white border-red-600"
                                            : "bg-gray-100 text-gray-700 border-gray-300"
                                        }`}
                                >
                                    Rating
                                </button>
                            </div>
                        </div>

                    </div>
                )}
            </div>

            {/* ---------------- MAIN GRID: SIDEBAR + PRODUCTS ---------------- */}
            <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6">

                {/* DESKTOP SIDEBAR */}
                <aside className="hidden md:block bg-white border rounded-xl p-4 h-max sticky top-24">

                    <div className="mb-6">
                        <h2 className="text-sm font-semibold text-gray-800 mb-2">Categories</h2>
                        <div className="flex flex-col gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => updateParam("category", cat)}
                                    className={`py-2 px-3 rounded-lg text-xs border
                    ${selectedCategory === cat
                                            ? "bg-red-600 text-white border-red-600"
                                            : "bg-gray-100 text-gray-700 border-gray-300"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-sm font-semibold text-gray-800 mb-2">Price Range</h2>
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => updateParam("price", "Low")}
                                className={`py-2 px-3 rounded-lg text-xs border
                  ${priceFilter === "Low"
                                        ? "bg-red-600 text-white border-red-600"
                                        : "bg-gray-100 text-gray-700 border-gray-300"
                                    }`}
                            >
                                Below ₹200
                            </button>

                            <button
                                onClick={() => updateParam("price", "High")}
                                className={`py-2 px-3 rounded-lg text-xs border
                  ${priceFilter === "High"
                                        ? "bg-red-600 text-white border-red-600"
                                        : "bg-gray-100 text-gray-700 border-gray-300"
                                    }`}
                            >
                                Above ₹200
                            </button>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-gray-800 mb-2">Sort By</h2>
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => updateParam("sort", "low-high")}
                                className={`py-2 px-3 rounded-lg text-xs border
                  ${sortBy === "low-high"
                                        ? "bg-red-600 text-white border-red-600"
                                        : "bg-gray-100 text-gray-700 border-gray-300"
                                    }`}
                            >
                                Price: Low → High
                            </button>

                            <button
                                onClick={() => updateParam("sort", "high-low")}
                                className={`py-2 px-3 rounded-lg text-xs border
                  ${sortBy === "high-low"
                                        ? "bg-red-600 text-white border-red-600"
                                        : "bg-gray-100 text-gray-700 border-gray-300"
                                    }`}
                            >
                                Price: High → Low
                            </button>

                            <button
                                onClick={() => updateParam("sort", "rating")}
                                className={`py-2 px-3 rounded-lg text-xs border
                  ${sortBy === "rating"
                                        ? "bg-red-600 text-white border-red-600"
                                        : "bg-gray-100 text-gray-700 border-gray-300"
                                    }`}
                            >
                                Rating
                            </button>
                        </div>
                    </div>

                </aside>

                {/* ---------------- PRODUCT GRID ---------------- */}
                <div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
                        {currentProducts.map((product) => (
                            <div
                                key={product._id}
                                className="group bg-white rounded-xl border overflow-hidden hover:shadow-md transform hover:scale-[1.02] transition-all"
                            >
                                <div className="w-full h-60 overflow-hidden">
                                    <img
                                        src={product.images[0].url}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition"
                                    />
                                </div>

                                <div className="p-4 text-center">
                                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-red-600 font-bold text-lg mt-1">₹{product.price}</p>

                                    <div className="mt-3 flex flex-col gap-2">
                                        <button className="py-2 bg-red-600 text-white rounded-full hover:bg-red-700 text-sm">
                                            Buy Now
                                        </button>
                                        <button className="py-2 border border-red-500 text-red-600 rounded-full hover:bg-red-50 text-sm">
                                            Add to Cart
                                        </button>
                                    </div>

                                    <p className="text-yellow-500 text-xs mt-2">⭐ {product.ratings}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ---------------- PAGINATION ---------------- */}
                    <div className="flex justify-center mt-10 gap-3">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setSearchParams({ page: String(currentPage - 1) })}
                            className="px-4 py-2 border rounded-lg hover:bg-red-50 disabled:opacity-50"
                        >
                            Previous
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setSearchParams({ page: String(i + 1) })}
                                className={`px-4 py-2 rounded-lg border ${currentPage === i + 1 ? "bg-red-600 text-white" : "hover:bg-red-50"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setSearchParams({ page: String(currentPage + 1) })}
                            className="px-4 py-2 border rounded
-lg hover:bg-red-50 disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EnvelopePage;
