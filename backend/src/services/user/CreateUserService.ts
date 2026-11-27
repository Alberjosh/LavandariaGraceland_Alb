import "dotenv/config"
import { hash } from "bcryptjs";
import prismaClient from "../../prisma/index";

interface CreateUserProps{
    name: string;
    email: string;
    password: string;
    role?: "ADMIN" | "STAFF" | "CLIENT";
}

class CreateUserService{
    async execute({name, email, password, role}: CreateUserProps){

        const userAlreadyExists = await prismaClient.user.findFirst({
            where:{
                email: email.toLowerCase()
            }
        })

        if(userAlreadyExists){
            throw new Error("Já existe uma conta com este email.")
        }

        const passwordHash = await hash(password, 12);

        const user = await prismaClient.user.create({
            data:{
                name: name,
                email: email.toLowerCase(),
                password: passwordHash,
                role: role ?? "CLIENT",

            },
            select:{
                id: true,
                name: true,
                email: true,
                role: true,
                createAt: true,
            },
        })

        return user;
    }
}
export {CreateUserService}