import { Request, Response } from "express";
import { UpdateUserRoleService } from "../../services/user/UpdateUserRoleService";
class UpdateUserRoleController {
  async handle(req: Request, res: Response) {
    const { userId, role } = req.body;
    const service = new UpdateUserRoleService();
    const user = await service.execute(req.user_id, userId, role);
    return res.json(user);
  }
}
export { UpdateUserRoleController };
