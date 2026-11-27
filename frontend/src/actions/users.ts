"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { User } from "@/lib/types";

export async function createManagedUserAction(formData: FormData) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Sessão expirada. Entre novamente." };
    const user = await apiClient<User>("/users/manage", {
      method: "POST", token,
      body: JSON.stringify({
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        password: String(formData.get("password") || ""),
        role: String(formData.get("role") || "CLIENT"),
      }),
    });
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível criar o utilizador." };
  }
}

export async function updateUserRoleAction(userId: string, role: User["role"]) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Sessão expirada. Entre novamente." };
    const user = await apiClient<User>("/users/role", {
      method: "PATCH", token,
      body: JSON.stringify({ userId, role }),
    });
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível alterar o perfil." };
  }
}

export async function updateProfileAction(formData: FormData) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Sessão expirada. Entre novamente." };
    const currentPassword = String(formData.get("currentPassword") || "");
    const newPassword = String(formData.get("newPassword") || "");
    const payload: Record<string, string> = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
    };
    if (newPassword) {
      payload.currentPassword = currentPassword;
      payload.newPassword = newPassword;
    }
    const user = await apiClient<User>("/me", {
      method: "PATCH", token, body: JSON.stringify(payload),
    });
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível atualizar o perfil." };
  }
}

export async function updateManagedUserAction(payload: { userId: string; name: string; email: string; role: User["role"] }) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Sessão expirada. Entre novamente." };
    const user = await apiClient<User>("/users", { method: "PATCH", token, body: JSON.stringify(payload) });
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível atualizar o utilizador." };
  }
}

export async function deleteUserAction(userId: string) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Sessão expirada. Entre novamente." };
    await apiClient(`/users?user_id=${encodeURIComponent(userId)}`, { method: "DELETE", token });
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Não foi possível excluir o utilizador." };
  }
}
