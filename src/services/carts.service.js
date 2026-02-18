import crypto from "crypto";

export class CartsService {
  constructor(cartsRepo, productsRepo, ticketsRepo) {
    this.cartsRepo = cartsRepo;
    this.productsRepo = productsRepo;
    this.ticketsRepo = ticketsRepo;
  }

  async createCart() {
    return this.cartsRepo.createEmpty();
  }

  async addProductToCart(cid, pid) {
    const cart = await this.cartsRepo.getById(cid);
    if (!cart) throw new Error("Cart not found");

    const product = await this.productsRepo.getById(pid);
    if (!product) throw new Error("Product not found");

    const found = cart.products.find(p => p.product.toString() === pid);
    if (found) found.quantity += 1;
    else cart.products.push({ product: pid, quantity: 1 });

    await this.cartsRepo.save(cart);
    return cart;
  }

  async purchase(cid, purchaserEmail) {
    const cart = await this.cartsRepo.getByIdPopulated(cid);
    if (!cart) throw new Error("Cart not found");

    let amount = 0;
    const remaining = [];
    const purchased = [];

    for (const item of cart.products) {
      const prod = item.product; // populate
      if (prod.stock >= item.quantity) {
        prod.stock -= item.quantity;
        await prod.save();

        const lineAmount = prod.price * item.quantity;
        amount += lineAmount;

        purchased.push({
          product: prod._id,
          quantity: item.quantity,
          price: prod.price
        });
      } else {
        // queda en carrito
        remaining.push({ product: prod._id, quantity: item.quantity });
      }
    }

    if (amount === 0) {
      // nada pudo comprarse
      cart.products = remaining;
      await cart.save();
      throw new Error("No products could be purchased due to insufficient stock");
    }

    const ticket = await this.ticketsRepo.create({
      code: crypto.randomBytes(8).toString("hex"),
      amount,
      purchaser: purchaserEmail,
      products: purchased
    });

    cart.products = remaining;
    await cart.save();

    return { ticket, remainingProducts: remaining };
  }
}
