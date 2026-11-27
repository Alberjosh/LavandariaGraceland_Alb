import { Request, Response } from "express";
import prismaClient from "../../prisma/index";
import { CreateClientOrderService } from "../../services/order/CreateClientOrderService";

class ClientOrdersController {
  async create(req: Request, res: Response) {
    try {
      const { observation, items } = req.body;
      const order = await new CreateClientOrderService().execute({
        userId: req.user_id!,
        observation,
        items,
      });
      return res.status(201).json(order);
    } catch (error) {
      return res.status(400).json({ error: error instanceof Error ? error.message : "Não foi possível criar o pedido." });
    }
  }

  async list(req: Request, res: Response) {
    const orders = await prismaClient.orderService.findMany({
      where: { customer_id: req.user_id },
      orderBy: { createAt: "desc" },
      select: {
        id: true, name: true, status: true, draft: true, observation: true, createAt: true, dataEntrega: true,
        payments: { where: { disabled: false }, select: { id: true, methodPay: true, status: true, amount: true, createAt: true } },
        itemOrderServices: { select: { id: true, amount: true, service: { select: { id: true, name: true, price: true, description: true, banner: true } } } },
      },
    });
    return res.json(orders);
  }
}
export { ClientOrdersController };
