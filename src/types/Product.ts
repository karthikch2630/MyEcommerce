// src/types/Product.ts
export type ImageItem = { url: string };

export type Product = {
  _id: string;
  name: string;
  price: number;
  images: ImageItem[];
  ratings: number;
  category: string;
  description?: string;

  stock?: number;        // NEW
  salePrice?: number;    // NEW (optional – auto generated)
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


export interface CartItem {
  product: Product;
  quantity: number;
}
