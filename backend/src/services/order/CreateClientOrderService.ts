import prismaClient from "../../prisma/index";

interface CreateClientOrderProps {
  userId: string;
  observation?: string;
  items: { service_id: string; amount: number }[];
}

class CreateClientOrderService {
  async execute({ userId, observation, items }: CreateClientOrderProps) {
    if (!items.length) throw new Error("Adicione pelo menos um serviço ao pedido.");
    const services = await prismaClient.service.findMany({
      where: { id: { in: items.map((item) => item.service_id) }, disable: false },
      select: { id: true },
    });
    if (services.length !== new Set(items.map((item) => item.service_id)).size) {
      throw new Error("Um ou mais serviços não estão disponíveis.");
    }
    const user = await prismaClient.user.findUnique({ where: { id: userId }, select: { name: true } });
    if (!user) throw new Error("Cliente não encontrado.");

    return prismaClient.orderService.create({
      data: {
        name: user.name,
        observation: observation ?? "",
        customer_id: userId,
        draft: false,
        itemOrderServices: {
          create: items.map((item) => ({ service_id: item.service_id, amount: item.amount })),
        },
      },
      select: {
        id: true, name: true, status: true, draft: true, observation: true, createAt: true,
        itemOrderServices: { select: { id: true, amount: true, service: { select: { id: true, name: true, price: true } } } },
      },
    });
  }
}
export { CreateClientOrderService };
