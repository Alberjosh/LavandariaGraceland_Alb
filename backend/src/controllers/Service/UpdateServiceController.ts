import { Request, Response } from "express";
import { UpdateServiceService } from "../../services/service/UpdateServiceService";
class UpdateServiceController {
  async handle(req: Request, res: Response) {
    const { service_id, name, description, price } = req.body;
    const service = await new UpdateServiceService().execute({ service_id, name, description, price: price === undefined ? undefined : Number(price), imageBuffer: req.file?.buffer, imageName: req.file?.originalname });
    return res.json(service);
  }
}
export { UpdateServiceController };
