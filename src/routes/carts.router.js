import { Router } from "express";
import { authCurrent } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";

import { ProductsDAO } from "../dao/mongo/products.dao.js";
import { CartsDAO } from "../dao/mongo/carts.dao.js";
import { TicketsDAO } from "../dao/mongo/tickets.dao.js";

import { ProductsRepository } from "../repositories/products.repository.js";
import { CartsRepository } from "../repositories/carts.repository.js";
import { TicketsRepository } from "../repositories/tickets.repository.js";

import { CartsService } from "../services/carts.service.js";
import { CartsController } from "../controllers/carts.controller.js";

const router = Router();

const productsRepo = new ProductsRepository(new ProductsDAO());
const cartsRepo = new CartsRepository(new CartsDAO());
const ticketsRepo = new TicketsRepository(new TicketsDAO());

const cartsService = new CartsService(cartsRepo, productsRepo, ticketsRepo);
const cartsController = new CartsController(cartsService);

// crear carrito 
router.post("/", cartsController.createCart);

// solo USER agrega al carrito
router.post("/:cid/product/:pid", authCurrent, authorizeRoles("user"), cartsController.addProduct);

// solo USER compra
router.post("/:cid/purchase", authCurrent, authorizeRoles("user"), cartsController.purchase);

export default router;
