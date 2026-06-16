import {
  createCategoryService,
  getCategoriesService,
  getCategoryByIdService,
  updateCategoryService,
  deleteCategoryService,
} from "../services/categories.service.js";

export const createCategory = async (req, res) => {
  const { title } = req.body;
  const created = await createCategoryService(title);
  res.status(201).json(created);
};

export const getCategories = async (req, res) => {
  const categories = await getCategoriesService();
  res.json(categories);
};

export const getCategoryById = async (req, res) => {
  const { id } = req.params;
  const category = await getCategoryByIdService(id);
  if (!category) return res.status(404).json({ error: "Categoría no encontrada" });
  res.json(category);
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  const updated = await updateCategoryService(id, title);
  if (!updated) return res.status(404).json({ error: "Categoría no encontrada" });
  res.json(updated);
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  const ok = await deleteCategoryService(id);
  if (!ok) return res.status(404).json({ error: "Categoría no encontrada" });
  res.json({ message: `Category ID ${id} borrada` });
};
