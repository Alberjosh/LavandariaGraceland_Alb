import type { Role } from "@prisma/client";
import prismaClient from "../../prisma/index";

interface Props { userId: string; name?: string; email?: string; role?: Role; }
class UpdateManagedUserService {
  async execute({ userId, name, email, role }: Props) {
    const target = await prismaClient.user.findUnique({ where: { id: userId } });
    if (!target) throw new Error("Utilizador não encontrado.");
    if (email && email.toLowerCase() !== target.email.toLowerCase()) {
      const exists = await prismaClient.user.findUnique({ where: { email: email.toLowerCase() } });
      if (exists) throw new Error("Este email já está associado a outra conta.");
    }
    if (target.role === "ADMIN" && role && role !== "ADMIN") {
      const admins = await prismaClient.user.count({ where: { role: "ADMIN" } });
      if (admins <= 1) throw new Error("Não é possível remover o último administrador.");
    }
    return prismaClient.user.update({
      where: { id: userId },
      data: { ...(name ? { name: name.trim() } : {}), ...(email ? { email: email.trim().toLowerCase() } : {}), ...(role ? { role } : {}) },
      select: { id: true, name: true, email: true, role: true, createAt: true },
    });
  }
}
export { UpdateManagedUserService };
