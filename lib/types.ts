export type ColorOption = {
  name: string;
  hex: string;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string; // category slug
  price: number; // in RUB
  material: string;
  colors: ColorOption[];
  sizes: string[];
  description: string;
  details: string[];
  images: string[];
  featured?: boolean;
  badge?: string;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
};
