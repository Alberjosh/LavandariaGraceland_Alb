import prismaClient from "../../prisma/index";

class DetailUserService{
    async execute(user_id: string){

        try{
            const user = await prismaClient.user.findFirst({
            where:{
                id: user_id
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createAt: true,
            }
        })

        if(!user){
            throw new Error("usuário não encontrado");
        }

        return user;
        }catch(err){
            throw new Error("usuário não encontrado");
        }

        
    }
}

export { DetailUserService }