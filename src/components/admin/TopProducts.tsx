interface ProductType {
  id: number;
  image: string;
  name: string;
  category: string;
  sold: number;
  revenue: string;
  progress: number; // percentage
}

const topProducts: ProductType[] = [
  {
    id: 1,
    image: "/products/envelope1.jpg",
    name: "Floral Invitation Envelope",
    category: "Envelopes",
    sold: 320,
    revenue: "₹18,500",
    progress: 75,
  },
  {
    id: 2,
    image: "/products/card1.webp",
    name: "Premium Wedding Card",
    category: "Cards",
    sold: 210,
    revenue: "₹12,200",
    progress: 60,
  },
  {
    id: 3,
    image: "/products/sticker1.webp",
    name: "Custom Logo Stickers",
    category: "Stickers",
    sold: 540,
    revenue: "₹25,400",
    progress: 90,
  },
  {
    id: 4,
    image: "/products/tag1.webp",
    name: "Gift Tags — Kraft Edition",
    category: "Tags",
    sold: 180,
    revenue: "₹7,900",
    progress: 45,
  },
];

export default function TopProducts() {
  return (
    <div className="space-y-4">

      {topProducts.map((p) => (
        <div
          key={p.id}
          className="
            flex items-center gap-4 
            bg-white/80 dark:bg-white/5 
            border border-pink-200/40 dark:border-pink-500/20
            p-4 rounded-xl backdrop-blur-xl
            transition hover:shadow-md
          "
        >
          {/* Product Image */}
          <img
            src={p.image}
            alt={p.name}
            className="w-16 h-16 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
          />

          {/* Product Info */}
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-800 dark:text-white">
              {p.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {p.category}
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full mt-2">
              <div
                className="h-2 rounded-full bg-pink-500"
                style={{ width: `${p.progress}%` }}
              />
            </div>
          </div>

          {/* Sales + Revenue */}
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              {p.sold} sold
            </p>
            <p className="text-xs text-pink-600 dark:text-pink-400">
              {p.revenue}
            </p>
          </div>
        </div>
      ))}

    </div>
  );
}
