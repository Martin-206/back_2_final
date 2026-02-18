import { Router } from "express";
import { CartModel } from "../models/cart.model.js";
import { ProductModel } from "../models/product.model.js";
import { authCurrent } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorize.js";
import { TicketModel } from "../models/ticket.model.js";
import crypto from "crypto";

const router = Router();

// crear carrito
router.post("/", async (req, res) => {
  const cart = await CartModel.create({ products: [] });
  res.status(201).json({ status: "success", cart });
});

// agregar producto al carrito (solo user)
router.post("/:cid/product/:pid", authCurrent, authorizeRoles("user"), async (req, res) => {
  const { cid, pid } = req.params;

  const cart = await CartModel.findById(cid);
  const product = await ProductModel.findById(pid);

  if (!cart || !product) {
    return res.status(404).json({ error: "Cart or Product not found" });
  }

  const existing = cart.products.find(p => p.product.toString() === pid);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.products.push({ product: pid, quantity: 1 });
  }

  await cart.save();
  res.json({ status: "success", cart });
});



router.post("/:cid/purchase", authCurrent, async (req, res) => {
  const { cid } = req.params;
  const cart = await CartModel.findById(cid).populate("products.product");

  if (!cart) return res.status(404).json({ error: "Cart not found" });

  let total = 0;
  const remainingProducts = [];

  for (const item of cart.products) {
    if (item.product.stock >= item.quantity) {
      item.product.stock -= item.quantity;
      await item.product.save();
      total += item.product.price * item.quantity;
    } else {
      remainingProducts.push(item);
    }
  }

  if (total > 0) {
    const ticket = await TicketModel.create({
      code: crypto.randomBytes(8).toString("hex"),
      amount: total,
      purchaser: req.user.email
    });

    cart.products = remainingProducts;
    await cart.save();

    return res.json({ status: "success", ticket, remainingProducts });
  }

  res.json({ status: "error", message: "No products purchased" });
});

export default router;
