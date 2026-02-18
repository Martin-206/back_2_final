export class CartsController {
  constructor(cartsService) {
    this.cartsService = cartsService;
  }

  createCart = async (req, res) => {
    const cart = await this.cartsService.createCart();
    res.status(201).json({ status: "success", cart });
  };

  addProduct = async (req, res) => {
    const { cid, pid } = req.params;
    const cart = await this.cartsService.addProductToCart(cid, pid);
    res.json({ status: "success", cart });
  };

  purchase = async (req, res) => {
    const { cid } = req.params;
    const { ticket, remainingProducts } = await this.cartsService.purchase(cid, req.user.email);
    res.json({ status: "success", ticket, remainingProducts });
  };
}
