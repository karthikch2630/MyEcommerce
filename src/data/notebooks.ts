import type { Product } from "../types/Product";

const notebookProducts: Product[] = [
  { _id: "n1", name: "Hardcover Ruled Notebook", price: 349, ratings: 4.7, images: [{ url: "/Notebooks/n1.webp" }], category: "Hardcover" },
  { _id: "n2", name: "Minimal Spiral Notebook", price: 199, ratings: 4.5, images: [{ url: "/Notebooks/n2.webp" }], category: "Spiral" },
  { _id: "n3", name: "Leatherette Journal", price: 799, ratings: 4.9, images: [{ url: "/Notebooks/n3.webp" }], category: "Premium" },
  { _id: "n4", name: "Dot Grid Notebook", price: 249, ratings: 4.6, images: [{ url: "/Notebooks/n4.webp" }], category: "DotGrid" },
  { _id: "n5", name: "Pocket Sized Notebook", price: 129, ratings: 4.3, images: [{ url: "/Notebooks/n5.webp" }], category: "Pocket" },
  { _id: "n6", name: "Artist Sketchbook", price: 499, ratings: 4.8, images: [{ url: "/Notebooks/n6.webp" }], category: "Sketch" },
  { _id: "n7", name: "Planner Daily Organizer", price: 599, ratings: 4.6, images: [{ url: "/Notebooks/n7.webp" }], category: "Planner" },
  { _id: "n8", name: "Eco Recycled Notebook", price: 179, ratings: 4.4, images: [{ url: "/Notebooks/n8.webp" }], category: "Eco" },
  { _id: "n9", name: "A5 Premium Notebook", price: 299, ratings: 4.5, images: [{ url: "/Notebooks/n9.webp" }], category: "A5" },
  { _id: "n10", name: "Wire Bound Sketch Pad", price: 399, ratings: 4.7, images: [{ url: "/Notebooks/n10.webp" }], category: "Sketch" },
  { _id: "n11", name: "Lined Pocket Notebook", price: 149, ratings: 4.2, images: [{ url: "/Notebooks/n11.webp" }], category: "Pocket" },
  { _id: "n12", name: "Personalized Name Notebook", price: 449, ratings: 4.8, images: [{ url: "/Notebooks/n12.webp" }], category: "Custom" },
];

export default notebookProducts;
