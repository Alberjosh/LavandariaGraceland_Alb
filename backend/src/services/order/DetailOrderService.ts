import prismaClient from "../../prisma/index";

interface DetailOrderProps{
    order_id: string;
}

class DetailOrderService {
    async execute({ order_id}: DetailOrderProps){
        try{
            const order = await prismaClient.orderService.findFirst({
                where: {
                    id: order_id,

                },
                select:{
                    id: true,
                    name: true,
                    draft: true,
                    status: true,
                    createAt: true,
                    updateAt: true,
                    observation: true,
                    dataEntrega: true,
                    payments: {
                        where: { disabled: false },
                        orderBy: { createAt: "desc" },
                        select: {
                            id: true,
                            methodPay: true,
                            status: true,
                            amount: true,
                            createAt: true,
                        },
                    },
                    itemOrderServices:{
                        select:{
                            id: true,
                            amount: true,
                            createAt: true,
                            service:{
                                select: {
                                    id: true,
                                    name: true,
                                    price: true,
                                    description: true,
                                    banner: true,
                                }
                                
                            },
                        },
                    },
                },
            });
            if(!order){
                throw new Error("Ordem nao encontrado");
            }

            return order;
            
        }catch(err){
            console.log(err);
            throw new Error("Falha ao buscar detalhes da ordem");
        }
    }
}
export {DetailOrderService}