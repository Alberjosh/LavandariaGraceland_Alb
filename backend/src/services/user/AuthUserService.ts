import { compare } from "bcryptjs";
import prismaClient from "../../prisma/index";
import {sign} from 'jsonwebtoken'

interface AuthUserServiceProps{
    email: string;
    password: string;
}

class AuthUserService{
    async execute({email, password}: AuthUserServiceProps){
        const user = await prismaClient.user.findFirst({
         where:{
            email: email,
         },   
        });

        if(!user){
            throw new Error("Email é obrigatório");
        }

        //Verificar se a senha esta correta
        const passwordMath =  await compare(password, user.password)

        if(!passwordMath){
            throw new Error("Email/Senha e obrigatorio")
        }

        //Gerar tOKEN
        const token = sign({
            name: user.name,
            email: user.email,

        }, process.env.JWT_SECRET as string, {
            subject: user.id,
            expiresIn: "30d"
        })

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: token,
        }
    }
}

export {AuthUserService}