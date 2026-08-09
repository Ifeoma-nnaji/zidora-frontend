import api from "./axios";

export const getProducts = () => {
  return api.get("/products");
};

export const getProduct = (id) => {
  return api.get(`/products/${id}`);
};

export const createProduct = (productData) => {
  return api.post("/products", productData);
};