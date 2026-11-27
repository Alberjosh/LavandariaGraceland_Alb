import prismaClient from "../../prisma/index";

interface DeleteServiceServicesProps{
    service_id: string;
}

class DeleteServiceServices{
    async execute({service_id}: DeleteServiceServicesProps){
        try{
            await prismaClient.service.update({
                where:{
                    id: service_id
                },
                data:{
                    disable: true,
                },
            });
            return {message: "Servico deletado/arquivado com sucesso!"};
        }catch(err){
            throw new Error("Falha ao deletar o servico")
        }
    }
}
export {DeleteServiceServices}