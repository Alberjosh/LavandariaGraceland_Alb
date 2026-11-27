import prismaClient from "../../prisma/index";

interface ItemProps{
    orderservice_id: string;
    service_id: string;
    amount: number;
}

class AddItemOrderService{
    async execute({ amount, orderservice_id, service_id}: ItemProps){
        try{

            const orderExists=await prismaClient.orderService.findFirst({
                where:{
                    id: orderservice_id
                }
            })
            if(!orderExists){
                throw new Error("Order nao encontrada");
            }

            const serviceExists = await prismaClient.service.findFirst({
                where:{
                    id: service_id,
                    disable: false,
                }
            })

            if(!serviceExists){
                throw new Error("Servico nao encontrada");
            }

            const item = await prismaClient.itemOrderService.create({
                data:{
                    orderservice_id: orderservice_id,
                    service_id: service_id,
                    amount: amount,
                },
                select:{
                    id:  true,
                    amount: true,
                    orderservice_id: true,
                    service_id: true,
                    createAt: true,
                    service:{
                        select:{
                            id: true,
                            name: true,
                            price: true,
                            description: true,
                            banner: true,
                        }
                    }
                }
            });

            return item;
        }catch(err){
            console.log(err);
            throw new Error("Falha ao adicionar item no pedido")
        }
    }
}
export {AddItemOrderService}