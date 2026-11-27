import prismaClient from "../../prisma/index";

interface ListServiceServicesProps {
    disable?: string;
}

class ListServiceServices{
    async execute({ disable }: ListServiceServicesProps){
        try{
            const services = await prismaClient.service.findMany({
               where: {
                disable: disable === "true" ? true : false,
               },
               select: {
                id: true,
                name: true,
                price: true,
                description: true,
                disable: true,
                banner: true,
                createAt: true,

               },
               orderBy:{
                createAt: "desc",
               }
            });
            return services;
        }catch(err){
        throw new Error("Falha o buscar servicos")
    }
    }
}

export {ListServiceServices}