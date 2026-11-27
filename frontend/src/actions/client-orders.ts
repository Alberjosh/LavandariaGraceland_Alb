"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";

export async function createClientOrderAction(input: {
  observation: string;
  items: { service_id: string; amount: number }[];
}) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Inicie sessão para continuar." };
    await apiClient("/client/orders", {
      method: "POST",
      token,
      body: JSON.stringify(input),
      cache: "no-store",
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível enviar o pedido." };
  }
}
