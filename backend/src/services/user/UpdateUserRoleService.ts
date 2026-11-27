import type { Role } from "@prisma/client";
import prismaClient from "../../prisma/index";

class UpdateUserRoleService {
  async execute(adminId: string, userId: string, role: Role) {
    if (adminId === userId) throw new Error("Não pode alterar o seu próprio perfil de acesso.");
    const target = await prismaClient.user.findUnique({ where: { id: userId } });
    if (!target) throw new Error("Utilizador não encontrado.");

    if (target.role === "ADMIN" && role !== "ADMIN") {
      const admins = await prismaClient.user.count({ where: { role: "ADMIN" } });
      if (admins <= 1) throw new Error("Não é possível remover o último administrador.");
    }

    return prismaClient.user.update({
      where: { id: userId }, data: { role },
      select: { id: true, name: true, email: true, role: true, createAt: true },
    });
  }
}
export { UpdateUserRoleService };
