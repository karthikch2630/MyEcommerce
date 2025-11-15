// src/types/Product.ts
export type ImageItem = { url: string };

export type Product = {
  _id: string;
  name: string;
  price: number;
  ratings: number;
  images: ImageItem[];
  category: string;
  description?: string;
  // other optional product fields
};

export type ProductFAQ = {
  question: string;
  answer: string;
};

export type ProductReview = {
  name: string;
  rating: number;
  comment: string;
  date: string; // ISO or readable string
};
