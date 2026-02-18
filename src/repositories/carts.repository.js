export class CartsRepository {
  constructor(dao) { this.dao = dao; }

  createEmpty() { return this.dao.createEmpty(); }
  getById(id) { return this.dao.getById(id); }
  getByIdPopulated(id) { return this.dao.getByIdPopulated(id); }
  save(cart) { return this.dao.save(cart); }
}
