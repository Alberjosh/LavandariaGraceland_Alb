import { Request, Response } from "express";
import {CreateOrderService} from "../../services/order/CreateOrderService";

class CreateOrderController {
  async handle(req: Request, res: Response) {
    try {
      const { name, observation } = req.body;

      if (!name) {
        return res.status(400).json({ error: "Nome é obrigatório" });
      }

      const createOrder = new CreateOrderService();

      const order = await createOrder.execute({
        name,
        observation,
      });

      return res.status(201).json(order);
    } catch (error) {
      return res.status(500).json({
        error: error instanceof Error ? error.message : "Erro interno",
      });
    }
  }
}

export{CreateOrderController}

