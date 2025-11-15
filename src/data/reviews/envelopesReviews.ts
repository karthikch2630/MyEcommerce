// src/data/reviews/envelopesReviews.ts
import type { ProductReview } from "../../types/Product";

const envelopesReviews: Record<string, ProductReview[]> = {
  "1": [
    { name: "Aarav", rating: 5, comment: "Amazing quality — looks very premium.", date: "2025-01-10" },
    { name: "Riya", rating: 4, comment: "Beautiful design. Slightly smaller than expected.", date: "2025-01-15" }
  ],
  "2": [
    { name: "Kiran", rating: 5, comment: "Perfect for wedding invites!", date: "2025-02-02" }
  ],
  "3": [
    { name: "Mounika", rating: 5, comment: "Kids loved them, great colors.", date: "2025-02-10" }
  ],
  "4": [
    { name: "Sandeep", rating: 5, comment: "Handmade finish is excellent.", date: "2025-03-05" }
  ],
  "5": [
    { name: "Priya", rating: 4, comment: "Nice vintage feel.", date: "2025-03-12" }
  ],
  "6": [
    { name: "Rahul", rating: 5, comment: "Shimmering finish looks premium.", date: "2025-04-01" }
  ],
  "7": [
    { name: "Anita", rating: 4, comment: "Pastel color is perfect for baby showers.", date: "2025-04-10" }
  ],
  "8": [
    { name: "Vikram", rating: 4, comment: "Good eco-friendly option.", date: "2025-04-20" }
  ],
  "9": [
    { name: "Sneha", rating: 5, comment: "Royal design — excellent for ceremony invites.", date: "2025-05-02" }
  ],
  "10": [
    { name: "Tarun", rating: 4, comment: "Clean and minimal.", date: "2025-05-10" }
  ],
  "11": [
    { name: "Hema", rating: 5, comment: "Bright and fun!", date: "2025-05-20" }
  ],
  "12": [
    { name: "Deepak", rating: 5, comment: "Perfect for weddings, great quality.", date: "2025-06-01" }
  ]
};

export default envelopesReviews;
