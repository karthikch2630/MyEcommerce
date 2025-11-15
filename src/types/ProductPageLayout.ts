import type { Product } from "./Product";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}


export interface FiltersProps {
  categories: string[];
  selectedCategory: string;
  priceFilter: string;
  sortBy: string;
  updateParam: (key: string, value: string) => void;
}

export interface ProductPageLayoutProps {
  title: string;
  quote: string;
  gradient: string;
  products: Product[];
  filters: FiltersProps;
  pagination: PaginationProps;
}
