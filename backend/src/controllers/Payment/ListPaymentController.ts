import { Request, Response } from "express";
import { ListPaymentServices } from "../../services/payment/ListPaymentServices";

class ListPaymentController{
    async handle(req: Request, res: Response){
        const disabled = req.query.disabled as boolean | undefined;

        const listPayment = new ListPaymentServices();

        const payments = await listPayment.execute({
            disabled: disabled ?? false,
        });

        res.status(200).json(payments);
    }
}
export { ListPaymentController }