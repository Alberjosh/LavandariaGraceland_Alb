import prismaClient from "../../prisma/index";

interface ListPaymentServiceProps{
    disabled: boolean;
}

class ListPaymentServices{
    async execute({disabled}: ListPaymentServiceProps){
        try{
        const payments= await prismaClient.payment.findMany({
            where:{
                disabled: disabled,
            },
            select: {
                id: true,
                methodPay: true,
                disabled: true,
                status: true,
                amount: true,
                orderservice_id: true,
                createAt: true,
                orderservice:{
                    select: {
                        id: true,
                        name: true,
                        observation: true,
                    },
                },
            },
            orderBy: {
                createAt: "desc",
            }
        })
        return payments;
        }catch(err){
            throw new Error("Falha ao buscar os pagametos");
        }
    }
}
export {ListPaymentServices}