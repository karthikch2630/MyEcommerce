export interface FilterSidebarProps {
  categories: string[];
  selectedCategory: string;
  priceFilter: string;
  sortBy: string;
  updateParam: (key: string, value: string) => void;
}
