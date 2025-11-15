import React, { useRef } from 'react';
import { motion } from 'framer-motion';

// ---------------- Types ----------------
interface Collection {
  id: number;
  name: string;
  description: string;
  image: string;
  itemCount: string;
  color: string;
}

interface CollectionCardProps {
  collection: Collection;
}

// ---------------- Arrow Icons ----------------
const ArrowLeftIcon: React.FC = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ArrowRightIcon: React.FC = () => (
  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

// ---------------- Collection Card ----------------
const CollectionCard: React.FC<CollectionCardProps> = ({ collection }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.3 }}
    className="group relative bg-white rounded-2xl overflow-hidden shadow-sm min-w-[250px] flex-shrink-0 hover:shadow-2xl transition-all duration-500"
  >
    <div className="relative h-64 overflow-hidden bg-gray-100">
      <img
        src={collection.image}
        alt={collection.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
        {collection.itemCount}
      </div>
    </div>
    <div className="p-5">
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
        {collection.name}
      </h3>
      <p className="text-gray-600 text-sm mb-4">{collection.description}</p>
      <a
        href={`/collection/${collection.name.toLowerCase()}`}
        className="inline-flex items-center space-x-2 text-sm font-semibold text-red-600 hover:text-pink-600 transition-colors group/link"
      >
        <span>Explore Now</span>
        <svg
          className="w-4 h-4 transition-transform group-hover/link:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </div>
    <div
      className={`h-1 bg-gradient-to-r ${collection.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
    />
  </motion.div>
);

// ---------------- Main Component ----------------
const OurCollection: React.FC = () => {
  const collections: Collection[] = [
    {
      id: 1,
      name: 'Envelopes',
      description: 'Luxury & Premium designs',
      image: 'https://images.unsplash.com/photo-1606115915090-be18fea23ec7?w=500&h=400&fit=crop',
      itemCount: '50+ Items',
      color: 'from-rose-400 to-pink-500',
    },
    {
      id: 2,
      name: 'Cards',
      description: 'For every occasion',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop',
      itemCount: '100+ Items',
      color: 'from-rose-400 to-pink-500',
    },
    {
      id: 3,
      name: 'Stickers',
      description: 'Creative & fun designs',
      image: 'https://images.unsplash.com/photo-1626897505254-e0f811aa9bf7?w=500&h=400&fit=crop',
      itemCount: '200+ Items',
      color: 'from-rose-400 to-pink-500',
    },
    {
      id: 4,
      name: 'Gift Corner',
      description: 'Perfect gift solutions',
      image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=500&h=400&fit=crop',
      itemCount: '75+ Items',
      color: 'from-rose-400 to-pink-500',
    },
    {
      id: 5,
      name: 'Notebooks',
      description: 'Premium stationery',
      image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&h=400&fit=crop',
      itemCount: '40+ Items',
      color: 'from-rose-400 to-pink-500',
    },
  ];

  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -260, behavior: 'smooth' });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: 260, behavior: 'smooth' });
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            Our Collection
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of premium stationery and gifts
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden relative">
          {/* Left Button */}
          <button
            aria-label="Scroll Left"
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-red-600 p-2 rounded-full shadow-lg z-10"
          >
            <ArrowLeftIcon />
          </button>

          {/* Right Button */}
          <button
            aria-label="Scroll Right"
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-red-600 p-2 rounded-full shadow-lg z-10"
          >
            <ArrowRightIcon />
          </button>

          <div
            ref={carouselRef}
            className="flex space-x-4 overflow-x-auto scroll-snap-x scrollbar-hide px-4"
          >
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-3">
            <span>View All Collections</span>
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurCollection;
