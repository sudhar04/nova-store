import api from "./api";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  stock?: number;
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get("/products");
  return response.data.products;
};

export const getProductById = async (
  id: number
): Promise<Product> => {
  const response = await api.get(`/products/${id}`);
  return response.data.product;
};
