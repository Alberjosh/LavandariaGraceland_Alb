import { apiClient } from "@/lib/api";
import { getToken, requiredAdmin } from "@/lib/auth";
import { User } from "@/lib/types";
import { UserManagement } from "@/components/dashboard/user-management";

export default async function UsersPage() {
  const currentUser = await requiredAdmin();
  const token = await getToken();
  const users = await apiClient<User[]>("/users", { token: token! });
  return (
    <div className="space-y-5">
      <div><h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Gestão de utilizadores</h1><p className="mt-1 text-sm text-slate-500">Cadastre contas e atribua os perfis de administrador, funcionário ou cliente.</p></div>
      <UserManagement users={users} currentUserId={currentUser.id} />
    </div>
  );
}
