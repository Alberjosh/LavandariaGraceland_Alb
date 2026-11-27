import { Request, Response, NextFunction } from "express";
import prismaClient from "../prisma/index";

export const isStaff = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user_id) {
      res.status(401).json({ error: "Autenticação necessária." });
      return;
    }
    const user = await prismaClient.user.findUnique({ where: { id: req.user_id }, select: { role: true } });
    if (!user || (user.role !== "ADMIN" && user.role !== "STAFF")) {
      res.status(403).json({ error: "Acesso permitido apenas a funcionários e administradores." });
      return;
    }
    next();
  } catch {
    res.status(500).json({ error: "Não foi possível validar as permissões." });
  }
};
