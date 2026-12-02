export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image_url: string;
  price: number | null;
  stock: number;
  fragrance: string;
  ingredients: string;
  featured: boolean;
  status: string;
  created_at: string;
}

export interface SessionUser {
  id: string;
  email: string;
  isAdmin: boolean;
}
