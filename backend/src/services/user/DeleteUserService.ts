import prismaClient from "../../prisma/index";
class DeleteUserService {
  async execute(adminId: string, userId: string) {
    if (!userId) throw new Error("Utilizador inválido.");
    if (adminId === userId) throw new Error("Não pode excluir a sua própria conta.");
    const target = await prismaClient.user.findUnique({ where: { id: userId } });
    if (!target) throw new Error("Utilizador não encontrado.");
    if (target.role === "ADMIN") {
      const admins = await prismaClient.user.count({ where: { role: "ADMIN" } });
      if (admins <= 1) throw new Error("Não é possível excluir o último administrador.");
    }
    await prismaClient.user.delete({ where: { id: userId } });
    return { message: "Utilizador excluído com sucesso." };
  }
}
export { DeleteUserService };
