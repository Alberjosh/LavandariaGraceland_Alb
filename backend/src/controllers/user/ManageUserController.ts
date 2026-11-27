import { Request, Response } from "express";
import { CreateUserService } from "../../services/user/CreateUserService";
class ManageUserController {
  async handle(req: Request, res: Response) {
    const { name, email, password, role } = req.body;
    const service = new CreateUserService();
    const user = await service.execute({ name, email, password, role });
    return res.status(201).json(user);
  }
}
export { ManageUserController };
