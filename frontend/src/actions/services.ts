"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
//import { Service } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function createServiceAction(formData: FormData){
    try{
        const token = await getToken();

        if (!token) {
            return {success: false, error: "Erro ao criar servico"};
            
        }

        /*const apiFormData = new FormData();

        const name = formData.get("name");
        const price = formData.get("price");
        const description = formData.get("description");
        const file = formData.get("file");

        if(name) apiFormData.append("name", name);
        if(price) apiFormData.append("price", price);
        if(description) apiFormData.append("description", description);
        if(file) apiFormData.append("file", file);
        */

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/service`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        });

        if(!response.ok){
            const error = await response.json();
            return {success: false, error: error.error || "Erro ao criar servico" };
        }

        await response.json();

        revalidatePath("/dashboard/services");

        return {success: true, error: ""};

    }catch(error){
        if(error instanceof Error){
            return { success: false, error: error.message };
        }

        return { success: false, error: "Erro ao criar Servico"};
    }
}


export async function deleteServiceAction(serviceId: string) {
  try {
    if (!serviceId) {
      return { success: false, error: "Falha ao deletar serviço" };
    }

    const token = await getToken();

    if (!token) {
      return { success: false, error: "Falha ao deletar serviço" };
    }

    await apiClient(`/service?service_id=${serviceId}`, {
      method: "DELETE",
      token: token,
    });

    revalidatePath("/dashboard/services");
    
    return { success: true, error: "" };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }

    return { success: false, error: "Erro ao deletar o serviço" };
  }
}

export async function updateServiceAction(formData: FormData) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Sessão expirada. Entre novamente." };
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/service`, { method: "PATCH", headers: { Authorization: `Bearer ${token}` }, body: formData });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return { success: false, error: error.error || "Não foi possível atualizar o serviço." };
    }
    revalidatePath("/dashboard/services");
    return { success: true, error: "" };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível atualizar o serviço." };
  }
}
