import { Request, Response } from "express";
import { UpdateManagedUserService } from "../../services/user/UpdateManagedUserService";
class UpdateManagedUserController {
  async handle(req: Request, res: Response) {
    const { userId, name, email, role } = req.body;
    const user = await new UpdateManagedUserService().execute({ userId, name, email, role });
    return res.json(user);
  }
}
export { UpdateManagedUserController };
