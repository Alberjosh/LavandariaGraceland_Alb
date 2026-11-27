
import prismaClient from "../../prisma/index";

interface CreatePaymentProps{
  methodPay: string;
  order_id: string;
}

class CreatePaymentService{
    async execute({ methodPay, order_id}: CreatePaymentProps){

        const orderExists = await prismaClient.orderService.findFirst({
                where:{
                    id: order_id,
                      },
                    include: {
                        itemOrderServices: {
                            include: {
                                service: true,
                            },
                        },
                    },
              
            });

            if(!orderExists){
                throw new Error("Order nao encontrado");
            }

             const total = orderExists.itemOrderServices.reduce((sum, item) => {
              return sum + item.service.price * item.amount;
            }, 0);
          

        try{

            const existing = await prismaClient.payment.findFirst({
                    where: {
                    orderservice_id: order_id,
                     },
                    });

            if (existing) {
             throw new Error("Pagamento já existe para este pedido");
            }
             
            const pay = await prismaClient.payment.create({
                data:{
                    methodPay: methodPay,
                    orderservice_id: order_id,
                    amount: total,
                    status: "paid",
                },
                select:{
                    id: true,
                    methodPay: true,
                    status: true,
                    amount: true,
                    orderservice_id: true,
                    createAt: true,
                }
            })

            /*await prismaClient.orderService.update({
                where: {id: order_id},
                data: {
                    status: true,
                },
            })*/

            return pay;

        }catch(err){
            console.log(err);
            throw new Error("Erro ao fazer o pagamento");
        }
    }
}
export {CreatePaymentService}