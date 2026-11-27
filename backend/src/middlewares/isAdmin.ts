import { Request, Response, NextFunction } from "express";
import prismaClient from "../prisma/index";

export const isAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
    const user_id = req.user_id;

    if(!user_id){
        res.status(403).json({
            error: "Acesso permitido apenas ao administrador.",
        });
        return;
    }
    const user = await prismaClient.user.findFirst({
        where:{
            id: user_id
        }
    })
      if(!user){
        res.status(403).json({
            error: "Acesso permitido apenas ao administrador.",
        });
        return;
    }

    if(user.role !== "ADMIN"){
        res.status(403).json({
            error: "Acesso permitido apenas ao administrador.",
        });
        return;
    }

    //Usuario e admin... entao segue normal...
    next();
    } catch {
        res.status(500).json({ error: "Erro ao verificar permissões do utilizador." });
    }

}