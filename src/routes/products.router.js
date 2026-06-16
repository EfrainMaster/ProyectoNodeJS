import { Router } from "express";

const router = Router();

import {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import authenticate from "../middleware/auth.middleware.js";

// Prefijo: /api/products

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.post("/create", authenticate, createProduct);
router.delete("/:id", authenticate, deleteProduct);

export default router;
