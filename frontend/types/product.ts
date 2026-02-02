export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
}

export interface ProductFilters {
  search: string;
  minPrice: string;
  maxPrice: string;
  sortBy: "price-asc" | "price-desc" | "name" | "";
}
