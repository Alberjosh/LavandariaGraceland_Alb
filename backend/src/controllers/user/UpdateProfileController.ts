import { Request, Response } from "express";
import { UpdateProfileService } from "../../services/user/UpdateProfileService";
class UpdateProfileController {
  async handle(req: Request, res: Response) {
    const service = new UpdateProfileService();
    const user = await service.execute({ userId: req.user_id, ...req.body });
    return res.json(user);
  }
}
export { UpdateProfileController };
