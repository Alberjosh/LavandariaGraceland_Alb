import prismaClient from "../../prisma/index";

interface DetailPaymentProps{
    payment_id: string;
}

class DetailPaymentService {
    async execute({ payment_id }: DetailPaymentProps){
        try{
            const payment = await prismaClient.payment.findFirst({
                where: {
                    id: payment_id,
                },
                select:{
                    id: true,
                    price: true,
                    methodPay: true,
                    status: true,
                    createAt: true,
                    updateAt: true,
                    orderservice:{
                        select: {
                            id: true,
                            total: true,
                        }
                    },
                        
                    
                },
            });
            if(!payment){
                throw new Error("Ordem nao encontrado");
            }

            return payment;
        }catch(err){
            console.log(err);
            throw new Error("Falha ao buscar detalhes do pagamento");
        }
    }
}
export {DetailPaymentService}