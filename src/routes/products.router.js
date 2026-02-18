import { Router } from "express";
import { authCurrent } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

import { ProductsDAO } from "../dao/mongo/products.dao.js";
import { ProductsRepository } from "../repositories/products.repository.js";
import { ProductsService } from "../services/products.service.js";
import { ProductsController } from "../controllers/products.controller.js";

const router = Router();

const productsDAO = new ProductsDAO();
const productsRepo = new ProductsRepository(productsDAO);
const productsService = new ProductsService(productsRepo);
const productsController = new ProductsController(productsService);

// público: listar
router.get("/", productsController.getAll);

// admin-only: CRUD
router.post("/", authCurrent, authorizeRoles("admin"), productsController.create);
router.put("/:pid", authCurrent, authorizeRoles("admin"), productsController.update);
router.delete("/:pid", authCurrent, authorizeRoles("admin"), productsController.delete);

export default router;
