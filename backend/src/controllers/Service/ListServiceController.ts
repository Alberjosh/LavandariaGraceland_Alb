import {Request, Response} from "express"
import { ListServiceServices } from "../../services/service/ListServiceServices"
import prismaClient from "../../prisma/index"

class ListServiceController{
    async handle(req: Request, res: Response){
        const requestedDisable = req.query.disable as string | undefined;
        const user = await prismaClient.user.findUnique({ where: { id: req.user_id }, select: { role: true } });
        const disable = user?.role === "CLIENT" ? "false" : requestedDisable;

        const listService= new ListServiceServices();

        const service = await listService.execute({
            disable: disable,
        });
        res.status(200).json(service);
    }
}
export {ListServiceController}