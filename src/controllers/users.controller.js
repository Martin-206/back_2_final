export class UsersController {
  constructor(usersService) {
    this.usersService = usersService;
  }

  getAll = async (req, res) => {
    const users = await this.usersService.getAll();
    res.json({ status: "success", users });
  };

  getById = async (req, res) => {
    const user = await this.usersService.getById(req.params.id);
    res.json({ status: "success", user });
  };

  create = async (req, res) => {
    const user = await this.usersService.create(req.body);
    res.status(201).json({ status: "success", user });
  };

  update = async (req, res) => {
    const user = await this.usersService.update(req.params.id, req.body);
    res.json({ status: "success", user });
  };

  delete = async (req, res) => {
    await this.usersService.delete(req.params.id);
    res.json({ status: "success" });
  };
}
