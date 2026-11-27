import { apiClient } from "@/lib/api";
import { getToken, requiredUser } from "@/lib/auth";
import { Order } from "@/lib/types";
import { ClientOrdersList } from "@/components/dashboard/client-orders";
import { redirect } from "next/navigation";

export default async function MyOrdersPage() {
  const user = await requiredUser();
  if (user.role !== "CLIENT") redirect("/dashboard/pedidos");
  const token = await getToken();
  const orders = await apiClient<Order[]>("/client/orders", { token: token!, cache: "no-store" });
  return <ClientOrdersList orders={orders} />;
}
