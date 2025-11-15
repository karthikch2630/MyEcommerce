export type Product = {
  _id: string;
  name: string;
  price: number;
  ratings: number;
  images: { url: string }[];
  category: string;
  description?: string; // ← ADD THIS
};
