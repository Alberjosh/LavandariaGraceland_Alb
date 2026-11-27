import { Orders } from "@/components/dashboard/orders";
import { getToken, requiredStaff } from "@/lib/auth";

export default async function Pedidos() {
  await requiredStaff();
  const token = await getToken();

  return <Orders token={token!} />;
}
