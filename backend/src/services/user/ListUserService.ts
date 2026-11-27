import prismaClient from "../../prisma/index";

class ListUserService {
  async execute() {
    const users = await prismaClient.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createAt: true,
      },
      orderBy: {
        createAt: "desc",
      },
    });

    return users;
  }
}

export { ListUserService };
