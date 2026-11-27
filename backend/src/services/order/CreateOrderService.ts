import prismaClient from "../../prisma/index";

interface CreateOrderServiceProps{
    name: string;
    observation?: string;
    
}

class CreateOrderService{
    async execute({ name, observation}: CreateOrderServiceProps){

       

        try{
            const order = await prismaClient.orderService.create({
               data: {
                name: name,
                observation: observation ?? "",
               },
               select:{
                id: true,
                status: true,
                draft: true,
                observation: true,
                name: true,
                createAt: true,
               },
            });

            return order;

        }catch(error){
            throw new Error("Falha ao criar pedido");
        }
    } 
}

export {CreateOrderService}