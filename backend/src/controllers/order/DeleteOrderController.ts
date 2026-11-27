import {Request, Response} from "express"
import { DeleteOrderService } from "../../services/order/DeleteOrderService"

class DeleteOrderController {
    async handle(req: Request, res: Response){
        const order_id = req.query?.order_id as string;

        const deleteOrder = new DeleteOrderService();

        const Order = await deleteOrder.execute({ order_id: order_id});

        res.json(Order);
    }
}
export { DeleteOrderController}