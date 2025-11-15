import React from "react";

// ---------------- Types ----------------
interface Product {
  id: number;
  category: string;
  title: string;
  description: string;
  features: string[];
  images: string[];
}

// ---------------- Sample Products ----------------
const products: Product[] = [
  {
    id: 1,
    category: "Envelopes",
    title: "Handcrafted Envelopes",
    description:
      "Elevate your correspondence with our exquisite collection of handcrafted envelopes. Each piece is meticulously designed with premium materials, featuring elegant patterns, luxurious textures, and vibrant colors. Perfect for weddings, special occasions, or adding a personal touch to your messages.",
    features: [
      "Premium quality paper stock",
      "Unique decorative patterns",
      "Available in multiple sizes",
      "Eco-friendly materials",
    ],
    images: ["/Product-collection/envelope1.webp", "/Product-collection/envelope2.webp", "/Product-collection/envelope3.webp"],
  },
  {
    id: 2,
    category: "Greeting Cards",
    title: "Designer Greeting Cards",
    description:
      "Express your feelings with our stunning collection of designer greeting cards. From birthdays to anniversaries, our cards feature beautiful artwork, thoughtful messages, and premium finishes that make every occasion memorable. Each card is a work of art that your loved ones will treasure.",
    features: [
      "Hand-illustrated designs",
      "Blank inside for personal messages",
      "Premium cardstock with matte finish",
      "Includes matching envelopes",
    ],
    images: ["/Product-collection/envelope4.webp", "/Product-collection/envelope5.webp", "/Product-collection/envelope6.webp"],
  },
  {
    id: 3,
    category: "Gift Tags",
    title: "Decorative Gift Tags",
    description:
      "Add a finishing touch to your gifts with our charming decorative gift tags. Beautifully crafted with intricate designs, these tags transform ordinary presents into extraordinary surprises. Perfect for holidays, birthdays, or any special celebration.",
    features: [
      "Assorted designs and shapes",
      "Pre-punched with string included",
      "Writeable surface",
      "Reusable and durable",
    ],
    images: ["/Product-collection/gifttag1.webp", "/Product-collection/gifttag2.webp"],
  },
  {
    id: 4,
    category: "Stickers",
    title: "Custom Sticker Collection",
    description:
      "Personalize everything with our vibrant sticker collection. From decorative seals to fun designs, our stickers are perfect for crafting, journaling, gift wrapping, and adding personality to any surface. High-quality materials ensure they stick perfectly and look amazing.",
    features: [
      "Waterproof and durable",
      "Easy peel-and-stick application",
      "Vibrant, fade-resistant colors",
      "Suitable for various surfaces",
    ],
    images: ["/Product-collection/sticker1.png", "/Product-collection/sticker2.jpeg", "/Product-collection/sticker3.webp"],
  },
];

// ---------------- Component ----------------
const ProductShow: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent text-center">
          Our Product Collection
        </h2>

        <div className="space-y-24">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8 lg:gap-12 items-center`}
            >
              {/* Images Section */}
              <div className="w-full lg:w-1/2">
                <div className="grid grid-cols-2 gap-4">
                  {product.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className={`${
                        imgIndex === 0 && product.images.length === 3
                          ? "col-span-2"
                          : imgIndex === 0 && product.images.length === 2
                          ? "col-span-2 row-span-1"
                          : ""
                      } ${
                        product.images.length === 3 && imgIndex > 0
                          ? "aspect-square"
                          : "aspect-video"
                      } overflow-hidden rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300`}
                    >
                      <img
                        src={image}
                        alt={`${product.category} ${imgIndex + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Description Section */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-red-100 to-pink-100 text-red-600 rounded-full text-sm font-semibold mb-4">
                    {product.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xl font-semibold text-gray-800">Features:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <svg
                          className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="mt-6 px-8 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  Shop {product.category}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShow;
