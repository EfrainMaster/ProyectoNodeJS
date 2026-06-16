import {
  fetchProducts,
  getProductById,
  createProductModel,
  deleteProductModel,
} from "../models/Product.js";

export const getAllProducts = async () => {
  return fetchProducts();
};

export const getProduct = async (id) => {
  return getProductById(id);
};

export const createProductService = async (data) => {
  return createProductModel(data);
};

export const deleteProductService = async (id) => {
  return deleteProductModel(id);
};
