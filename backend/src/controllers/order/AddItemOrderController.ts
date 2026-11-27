import { Request, Response } from "express";
import { AddItemOrderService } from "../../services/order/AddItemOrderService";

class AddItemOrderController{
    async handle(req: Request, res: Response){
        const { orderservice_id, service_id, amount} = req.body;

        const addItem = new AddItemOrderService();

        const newItem = await addItem.execute({
            orderservice_id: orderservice_id,
            service_id: service_id,
            amount: amount,
            
        });

        res.status(201).json(newItem);
    }
}
export {AddItemOrderController}