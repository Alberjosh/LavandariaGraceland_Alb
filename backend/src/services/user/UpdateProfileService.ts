import { compare, hash } from "bcryptjs";
import prismaClient from "../../prisma/index";

interface UpdateProfileProps {
  userId: string;
  name?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
}

class UpdateProfileService {
  async execute({ userId, name, email, currentPassword, newPassword }: UpdateProfileProps) {
    const user = await prismaClient.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error("Utilizador não encontrado.");

    if (email && email.toLowerCase() !== user.email.toLowerCase()) {
      const exists = await prismaClient.user.findUnique({ where: { email: email.toLowerCase() } });
      if (exists) throw new Error("Este email já está associado a outra conta.");
    }

    const data: { name?: string; email?: string; password?: string } = {};
    if (name?.trim()) data.name = name.trim();
    if (email?.trim()) data.email = email.trim().toLowerCase();

    if (newPassword) {
      if (!currentPassword || !(await compare(currentPassword, user.password))) {
        throw new Error("A palavra-passe atual está incorreta.");
      }
      if (newPassword.length < 8) throw new Error("A nova palavra-passe deve ter pelo menos 8 caracteres.");
      data.password = await hash(newPassword, 12);
    }

    return prismaClient.user.update({
      where: { id: userId }, data,
      select: { id: true, name: true, email: true, role: true, createAt: true },
    });
  }
}
export { UpdateProfileService };
