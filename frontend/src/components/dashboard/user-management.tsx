"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/lib/types";
import { createManagedUserAction, updateManagedUserAction, deleteUserAction } from "@/actions/users";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Users, ShieldCheck, Pencil, Trash2, X, Save } from "lucide-react";

const roleLabels: Record<User["role"], string> = { ADMIN: "Administrador", STAFF: "Funcionário", CLIENT: "Cliente" };

export function UserManagement({ users, currentUserId }: { users: User[]; currentUserId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState<User | null>(null);

  async function handleCreate(formData: FormData) {
    setError(""); setSuccess("");
    const result = await createManagedUserAction(formData);
    if (!result.success) { setError(result.error || "Erro ao criar utilizador."); return; }
    setSuccess("Utilizador cadastrado com sucesso.");
    (document.getElementById("create-user-form") as HTMLFormElement | null)?.reset();
    router.refresh();
  }

  async function handleUpdate(formData: FormData) {
    if (!editing) return;
    setError(""); setSuccess("");
    const result = await updateManagedUserAction({
      userId: editing.id,
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      role: String(formData.get("role") || "CLIENT") as User["role"],
    });
    if (!result.success) { setError(result.error || "Erro ao atualizar utilizador."); return; }
    setEditing(null); setSuccess("Utilizador atualizado com sucesso."); router.refresh();
  }

  function handleDelete(user: User) {
    if (!window.confirm(`Tem a certeza de que pretende excluir ${user.name}? Esta operação não pode ser desfeita.`)) return;
    setError(""); setSuccess("");
    startTransition(async () => {
      const result = await deleteUserAction(user.id);
      if (!result.success) { setError(result.error || "Erro ao excluir utilizador."); return; }
      setSuccess("Utilizador excluído com sucesso."); router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <Card className="border-slate-200 bg-white text-slate-800">
        <CardHeader><CardTitle className="flex items-center gap-2"><UserPlus className="h-5 w-5 text-cyan-700" /> Cadastrar utilizador</CardTitle></CardHeader>
        <CardContent>
          <form id="create-user-form" action={handleCreate} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Input name="name" placeholder="Nome completo" minLength={3} required className="h-10" />
            <Input name="email" type="email" placeholder="Email" required className="h-10" />
            <Input name="password" type="password" placeholder="Senha (mín. 8 caracteres)" minLength={8} required className="h-10" />
            <select name="role" defaultValue="CLIENT" className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"><option value="CLIENT">Cliente</option><option value="STAFF">Funcionário</option><option value="ADMIN">Administrador</option></select>
            <Button type="submit" className="h-10 bg-cyan-700 hover:bg-cyan-800"><UserPlus className="mr-2 h-4 w-4" /> Cadastrar</Button>
          </form>
          {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
          {success && <p role="status" className="mt-3 text-sm text-emerald-700">{success}</p>}
        </CardContent>
      </Card>

      <Card className="border-slate-200 bg-white text-slate-800">
        <CardHeader><CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-cyan-700" /> Utilizadores cadastrados ({users.length})</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {users.map((user) => (
            <div key={user.id} className="rounded-xl border border-slate-100 p-4">
              {editing?.id === user.id ? (
                <form action={handleUpdate} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Input name="name" defaultValue={user.name} minLength={3} required aria-label="Nome" />
                  <Input name="email" type="email" defaultValue={user.email} required aria-label="Email" />
                  <select name="role" defaultValue={user.role} className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"><option value="CLIENT">Cliente</option><option value="STAFF">Funcionário</option><option value="ADMIN">Administrador</option></select>
                  <div className="flex gap-2"><Button type="submit" disabled={pending} className="bg-cyan-700"><Save className="mr-1 h-4 w-4" /> Guardar</Button><Button type="button" variant="outline" onClick={() => setEditing(null)}><X className="mr-1 h-4 w-4" /> Cancelar</Button></div>
                </form>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0"><p className="font-semibold text-slate-800">{user.name} {user.id === currentUserId && <span className="text-xs font-normal text-slate-400">(Você)</span>}</p><p className="truncate text-sm text-slate-500">{user.email}</p><p className="mt-1 text-xs text-slate-400">Registado em {new Date(user.createAt).toLocaleDateString("pt-PT")}</p></div>
                  <div className="flex flex-wrap items-center gap-2">{user.role === "ADMIN" && <ShieldCheck className="h-4 w-4 text-cyan-700" />}<Badge variant="secondary">{roleLabels[user.role]}</Badge>
                    <Button type="button" size="sm" variant="outline" onClick={() => { setEditing(user); setError(""); setSuccess(""); }}><Pencil className="mr-1 h-4 w-4" /> Editar</Button>
                    <Button type="button" size="sm" variant="destructive" disabled={pending || user.id === currentUserId} title={user.id === currentUserId ? "Não pode excluir a própria conta" : "Excluir utilizador"} onClick={() => handleDelete(user)}><Trash2 className="mr-1 h-4 w-4" /> Excluir</Button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {users.length === 0 && <p className="py-8 text-center text-sm text-slate-500">Ainda não existem utilizadores cadastrados.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
