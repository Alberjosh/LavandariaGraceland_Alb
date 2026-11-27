import { Request, Response } from "express";
import { DetailPaymentService } from "../../services/payment/DetailPaymentService";

class DetailPaymentController{
    async handle(req: Request, res: Response){
        const {payment_id} = req.query;

        

        const detailPayment = new DetailPaymentService();



        const payment = await detailPayment.execute({
            payment_id: payment_id as string,
        });

        res.status(200).json(payment);
    }
}
export { DetailPaymentController }