"use server";

import { getToken } from "@/lib/auth";
import { getApiUrl } from "@/lib/api";

export async function exportReportAction(): Promise<{
  success: boolean;
  error?: string;
  data?: string;
}> {
  const token = await getToken();

  if (!token) {
    return { success: false, error: "Não autenticado" };
  }

  try {
    const response = await fetch(`${getApiUrl()}/report`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return { success: false, error: "Erro ao exportar relatório" };
    }

    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    return { success: true, data: base64 };
  } catch {
    return { success: false, error: "Erro ao exportar relatório" };
  }
}
