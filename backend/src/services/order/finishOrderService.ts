import prismaClient from "../../prisma/index";

interface FinishOrderProps{
    order_id: string;
}

class FinishOrderService {
    async execute({ order_id }: FinishOrderProps){
        try{
            const order = await prismaClient.orderService.findFirst({
                where:{
                    id: order_id,
                },
            });

            if (!order){
                throw new Error("Falha ao finalizar o pedido");
            }

            const updateOrder = await prismaClient.orderService.update({
                where:{
                    id: order_id,
                },
                data: {
                    status: true,
                },
                select:{
                    id: true,
                    name: true,
                    draft: true,
                    status: true,
                    createAt: true,
                },
            });

            return updateOrder
        }catch(err){
            console.log(err)
            throw new Error("Falha ao enviar pedido");
        }
    }
}
export {FinishOrderService }