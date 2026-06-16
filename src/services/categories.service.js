export const createCategoryService = async (title) => {
  // Placeholder: In a real app this would persist to DB
  return { id: 1, title };
};

export const getCategoriesService = async () => {
  return [{ id: 1, title: "General" }];
};

export const getCategoryByIdService = async (id) => {
  if (Number(id) !== 1) return null;
  return { id: 1, title: "General" };
};

export const updateCategoryService = async (id, title) => {
  if (Number(id) !== 1) return null;
  return { id: 1, title };
};

export const deleteCategoryService = async (id) => {
  if (Number(id) !== 1) return false;
  return true;
};
