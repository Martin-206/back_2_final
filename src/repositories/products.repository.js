export class ProductsRepository {
  constructor(dao) { this.dao = dao; }

  getAll() { return this.dao.getAll(); }
  getById(id) { return this.dao.getById(id); }
  getByCode(code) { return this.dao.getByCode(code); }
  create(data) { return this.dao.create(data); }
  updateById(id, data) { return this.dao.updateById(id, data); }
  deleteById(id) { return this.dao.deleteById(id); }
}
