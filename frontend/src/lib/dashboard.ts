import { formatPrice } from "@/lib/format";
import { Order, Payments, User } from "@/lib/types";

export function getDashboardStats(
  payments: Payments[],
  orders: Order[],
  users: User[]
) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

  const totalSales90Days = payments
    .filter(
      (p) =>
        p.status === "paid" &&
        new Date(p.createAt) >= ninetyDaysAgo
    )
    .reduce((sum, p) => sum + p.amount, 0);

  const newClients30Days = users.filter(
    (u) => u.role === "CLIENT" && new Date(u.createAt) >= thirtyDaysAgo
  ).length;

  const ordersToday = orders.filter(
    (o) => o.createAt && new Date(o.createAt) >= today
  ).length;

  const orders30Days = orders.filter(
    (o) => o.createAt && new Date(o.createAt) >= thirtyDaysAgo
  ).length;

  return {
    totalSales90Days,
    newClients30Days,
    ordersToday,
    orders30Days,
    formattedSales: formatPrice(totalSales90Days),
  };
}

export function getMonthlySalesData(payments: Payments[]) {
  const months = [
    "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
    "Jul", "Ago", "Set", "Out", "Nov", "Dez",
  ];

  const now = new Date();
  const data: { month: string; vendas: number }[] = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = date.getMonth();
    const year = date.getFullYear();

    const total = payments
      .filter((p) => {
        const payDate = new Date(p.createAt);
        return (
          p.status === "paid" &&
          payDate.getMonth() === month &&
          payDate.getFullYear() === year
        );
      })
      .reduce((sum, p) => sum + p.amount, 0);

    data.push({
      month: months[month],
      vendas: total / 100,
    });
  }

  return data;
}

export function getRecentClients(users: User[]) {
  return users
    .filter((user) => user.role === "CLIENT")
    .sort((a, b) => new Date(b.createAt).getTime() - new Date(a.createAt).getTime())
    .slice(0, 5);
}
