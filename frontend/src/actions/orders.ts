"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { Order } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function createOrderAction(data: {
  name: string;
  observation: string;
}) {
  try {
    const token = await getToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/order`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const resData = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: resData?.error || resData?.message,
      };
    }

    revalidatePath("/dashboard/pedidos");

    return { success: true, error: "" };

  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro",
    };
  }
}


export async function finishOrderAction(orderId: string) {
  if (!orderId) {
    return { success: false, error: "Falha ao finalizar o pedido" };
  }

  try {
    const token = await getToken();

    if (!token) {
      return { success: false, error: "Falha ao finalizar o pedido" };
    }

    const data = {
      order_id: orderId,
    };

    

    await apiClient("/order/finish", {
      method: "PUT",
      body: JSON.stringify(data),
      token: token,
    });

    revalidatePath("/dashboard");

    return { success: true, error: "" };
  } catch (err) {
    console.log(err);
    return { success: false, error: "Falha ao finalizar o pedido" };
  }
}

export async function addItemOrderAction(data: {
  orderservice_id: string;
  service_id: string;
  amount: number;
}) {
  try {
    const token = await getToken();

    if (!token) {
      return { success: false, error: "Erro ao add Item na Order" };
    }

    await apiClient("/order/add", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });

    revalidatePath("/dashboard/pedidos");

    return { success: true, error: "" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }

    return { success: false, error: "Erro adicionar item no pedido" };
  }
}

export async function sendOrderAction(data: {
  order_id: string;
  name: string;
}) {
  try {
    const token = await getToken();

    if (!token) {
      return { success: false, error: "Erro ao enviar pedido" };
    }

    await apiClient("/order/send", {
      method: "PUT",
      body: JSON.stringify(data),
      token,
    });

    revalidatePath("/dashboard/pedidos");

    return { success: true, error: "" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }

    return { success: false, error: "Erro ao enviar pedido" };
  }
}