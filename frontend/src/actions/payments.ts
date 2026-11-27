"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createPaymentAction(data: {
  methodPay: string;
  order_id: string;
}) {
  try {
    const token = await getToken();

    if (!token) {
      return { success: false, error: "Erro ao fazer o pagamento" };
    }

    await apiClient("/payment", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });

    revalidatePath("/dashboard/payment");

    return { success: true, error: "" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }

    return { success: false, error: "Erro ao fazer o pagamento" };
  }
}
