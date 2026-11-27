"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/lib/types";
import { updateProfileAction } from "@/actions/users";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserRound, LockKeyhole } from "lucide-react";

export function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(formData: FormData) {
    setMessage(""); setError("");
    startTransition(async () => {
      const result = await updateProfileAction(formData);
      if (!result.success) { setError(result.error || "Não foi possível atualizar o perfil."); return; }
      setMessage("Perfil atualizado com sucesso.");
      router.refresh();
    });
  }

  return (
    <Card className="border-slate-200 bg-white text-slate-800">
      <CardHeader><CardTitle className="flex items-center gap-2"><UserRound className="h-5 w-5 text-cyan-700" /> Dados pessoais</CardTitle></CardHeader>
      <CardContent>
        <form action={submit} className="space-y-4">
          <div className="space-y-1.5"><Label htmlFor="profile-name">Nome completo</Label><Input id="profile-name" name="name" defaultValue={user.name} minLength={3} required className="h-10" /></div>
          <div className="space-y-1.5"><Label htmlFor="profile-email">Email</Label><Input id="profile-email" name="email" type="email" defaultValue={user.email} required className="h-10" /></div>
          <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">Perfil de acesso: <strong>{user.role === "ADMIN" ? "Administrador" : user.role === "STAFF" ? "Funcionário" : "Cliente"}</strong>. A alteração deste perfil é exclusiva de um administrador.</div>
          <div className="border-t border-slate-100 pt-4"><p className="mb-3 flex items-center gap-2 font-medium"><LockKeyhole className="h-4 w-4 text-cyan-700" /> Alterar palavra-passe (opcional)</p>
            <div className="grid gap-3 sm:grid-cols-2"><div className="space-y-1.5"><Label htmlFor="currentPassword">Palavra-passe atual</Label><Input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" className="h-10" /></div><div className="space-y-1.5"><Label htmlFor="newPassword">Nova palavra-passe</Label><Input id="newPassword" name="newPassword" type="password" minLength={8} autoComplete="new-password" className="h-10" /></div></div>
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}{message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
          <Button type="submit" disabled={pending} className="bg-cyan-700 hover:bg-cyan-800">{pending ? "A guardar..." : "Guardar alterações"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
