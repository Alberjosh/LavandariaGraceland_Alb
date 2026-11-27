import prismaClient from "../../prisma/index";

interface ListOrderServiceProps{
    draft?: string;
}

class ListOrderService{
    async execute({draft}: ListOrderServiceProps){

        const orders = await prismaClient.orderService.findMany({
            where: draft !== undefined ? {
                draft: draft === "true" ? true : false
            } : undefined,
              select:{
            id: true,
            draft: true,
            status: true,
            name: true,
            createAt: true,
            itemOrderServices:{
                select:{
                    id: true,
                    amount: true,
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
            }

        }
        });

        return orders;
      
    }
}
export {ListOrderService}