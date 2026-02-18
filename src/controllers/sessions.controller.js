import { UserDTO } from "../dto/user.dto.js";

export const current = (req, res) => {
  // req.user viene de passport "current"
  return res.json({ status: "success", user: new UserDTO(req.user) });
};
