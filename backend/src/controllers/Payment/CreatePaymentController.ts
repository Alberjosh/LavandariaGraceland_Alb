import { Request, Response } from "express";
import { CreatePaymentService } from "../../services/payment/CreatePaymentService";

class CreatePaymentController{
    async handle(req: Request, res: Response){
        try {
            const { methodPay, order_id} = req.body;

            const createPay = new CreatePaymentService();

            const pay = await createPay.execute({
                methodPay,
                order_id,
            });

            return res.status(201).json(pay);
        } catch (error) {
            return res.status(400).json({
                error: error instanceof Error ? error.message : "Erro ao fazer pagamento",
            });
        }
    }
}
export {CreatePaymentController}