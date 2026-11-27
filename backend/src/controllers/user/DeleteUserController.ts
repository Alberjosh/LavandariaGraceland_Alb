import { Request, Response } from "express";
import { DeleteUserService } from "../../services/user/DeleteUserService";
class DeleteUserController {
  async handle(req: Request, res: Response) {
    const userId = String(req.query.user_id || "");
    const result = await new DeleteUserService().execute(req.user_id, userId);
    return res.json(result);
  }
}
export { DeleteUserController };
