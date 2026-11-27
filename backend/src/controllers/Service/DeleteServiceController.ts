import { Request, Response } from "express";
import { DeleteServiceServices } from "../../services/service/DeleteServiceServices";

class DeleteServiceController{
    async handle(req: Request, res: Response){
        const service_id = req.query?.service_id as string

        const deleteService = new DeleteServiceServices();

        const service = await deleteService.execute({ service_id: service_id})

        res.status(200).json(service);
    }
}
export {DeleteServiceController}