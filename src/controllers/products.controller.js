const products = [
  { id: 1, name: "Mouse", price: 12000 },
  { id: 2, name: "Teclado", price: 25000 },
  { id: 3, name: "Monitor", price: 150000 },
];

import {
  getAllProducts,
  getProduct,
  createProductService,
  deleteProductService,
} from "../services/products.service.js";

export const getProducts = async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  const product = await getProduct(id);
  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }
  res.json(product);
};

export const createProduct = async (req, res) => {
  const { name, price, categoryID } = req.body;

  if (!name || !price || !categoryID) {
    return res.status(422).json({ message: "Faltan datos obligatorios" });
  }

  if (categoryID != 1) {
    return res.status(404).json({ message: "Categoría no válida" });
  }

  const newProduct = { name, price, category: 1 };
  const created = await createProductService(newProduct);
  res.status(201).json(created);
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const product = await getProduct(id);
  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }
  await deleteProductService(id);
  res.json({ message: "Producto eliminado", product });
};
