import prismaClient from "../../prisma/index";

interface SendOrderProps{
    name: string;
    order_id: string;
}

class SendOrderService{
    async execute({name, order_id}: SendOrderProps){
        try{
           
            const order = await prismaClient.orderService.findFirst({
                where:{
                    id: order_id,
                    name: name,
                }
            })

             if(!order){
                throw new Error("Falha em buscar o usuario")
            }

            //actualiza a propriedade draft para false
            const update = await prismaClient.orderService.update({
                where:{
                    id: order_id,
                },
                data: {
                    draft: false,
                    name: name,
                },
                select:{
                    id: true,
                    name: true,
                    draft: true,
                    status: true,
                    createAt: true,
                }
            });

            return update;

        }catch(err){
            console.log(err);
            throw new Error("Falha ao enviar pedido")
        }
    }
}

export { SendOrderService }