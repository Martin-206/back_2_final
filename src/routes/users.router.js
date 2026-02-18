import { Router } from "express";
import { authCurrent } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

import { UsersDAO } from "../dao/mongo/users.dao.js";
import { UsersRepository } from "../repositories/users.repository.js";
import { UsersService } from "../services/users.service.js";
import { UsersController } from "../controllers/users.controller.js";

const router = Router();

const usersController = new UsersController(
  new UsersService(
    new UsersRepository(new UsersDAO())
  )
);

// Admin-only CRUD
router.get("/", authCurrent, authorizeRoles("admin"), usersController.getAll);
router.get("/:id", authCurrent, authorizeRoles("admin"), usersController.getById);
router.post("/", authCurrent, authorizeRoles("admin"), usersController.create);
router.put("/:id", authCurrent, authorizeRoles("admin"), usersController.update);
router.delete("/:id", authCurrent, authorizeRoles("admin"), usersController.delete);

export default router;
