export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: string | null;
  image: string | null;
  badge: string | null;
}

export interface CartItem extends Product {
  quantity: number;
}
