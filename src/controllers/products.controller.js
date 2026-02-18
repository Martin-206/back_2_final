export class ProductsController {
  constructor(productsService) {
    this.productsService = productsService;
  }

  getAll = async (req, res) => {
    const products = await this.productsService.getAll();
    res.json({ status: "success", products });
  };

  create = async (req, res) => {
    const product = await this.productsService.create(req.body);
    res.status(201).json({ status: "success", product });
  };

  update = async (req, res) => {
    const product = await this.productsService.update(req.params.pid, req.body);
    res.json({ status: "success", product });
  };

  delete = async (req, res) => {
    await this.productsService.delete(req.params.pid);
    res.json({ status: "success" });
  };
}
