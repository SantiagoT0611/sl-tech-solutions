export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  salePrice?: number;
  images: string[];
  shortDescription: string;
  description: string;
  stock: number;
  rating?: number;
  tags?: string[];
  isFeatured?: boolean;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  productCount?: number;
};
