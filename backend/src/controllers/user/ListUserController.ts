import { Request, Response } from "express";
import { ListUserService } from "../../services/user/ListUserService";

class ListUserController {
  async handle(_req: Request, res: Response) {
    const listUser = new ListUserService();
    const users = await listUser.execute();
    return res.status(200).json(users);
  }
}

export { ListUserController };
