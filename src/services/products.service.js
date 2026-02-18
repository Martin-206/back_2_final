export class ProductsService {
  constructor(productsRepo) {
    this.productsRepo = productsRepo;
  }

  async getAll() {
    return this.productsRepo.getAll();
  }

  async create(payload) {
    const exists = await this.productsRepo.getByCode(payload.code);
    if (exists) throw new Error("Product code already exists");
    return this.productsRepo.create(payload);
  }

  async update(pid, payload) {
    const updated = await this.productsRepo.updateById(pid, payload);
    if (!updated) throw new Error("Product not found");
    return updated;
  }

  async delete(pid) {
    const deleted = await this.productsRepo.deleteById(pid);
    if (!deleted) throw new Error("Product not found");
    return true;
  }
}
