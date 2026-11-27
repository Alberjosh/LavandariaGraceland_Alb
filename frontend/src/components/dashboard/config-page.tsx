"use client";

import { useState } from "react";
import { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet } from "lucide-react";
import { exportReportAction } from "@/actions/report";
import { ProfileForm } from "@/components/dashboard/profile-form";

export function ConfigPage({ user }: { user: User }) {
  const [isExporting, setIsExporting] = useState(false);
  async function handleExport() {
    setIsExporting(true);
    try {
      const result = await exportReportAction();
      if (!result.success || !result.data) { alert(result.error || "Erro ao exportar relatório"); return; }
      const bytes = Uint8Array.from(atob(result.data), (char) => char.charCodeAt(0));
      const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a"); link.href = url; link.download = "relatorio-lavandaria.xlsx"; link.click(); URL.revokeObjectURL(url);
    } finally { setIsExporting(false); }
  }
  return (
    <div className="space-y-5 sm:space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Configurações</h1><p className="mt-1 text-sm text-slate-500">Atualize os seus dados pessoais e as preferências da conta.</p></div>
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <ProfileForm user={user} />
        {user.role === "ADMIN" && <Card className="h-fit border-slate-200 bg-white text-slate-800"><CardHeader><CardTitle className="flex items-center gap-2"><FileSpreadsheet className="h-5 w-5 text-cyan-700" /> Relatórios</CardTitle></CardHeader><CardContent className="space-y-4"><p className="text-sm text-slate-500">Exporte um relatório Excel com os pagamentos registados no sistema.</p><Button onClick={handleExport} disabled={isExporting} className="bg-cyan-700 hover:bg-cyan-800"><Download className="mr-2 h-4 w-4" />{isExporting ? "A exportar..." : "Exportar relatório Excel"}</Button></CardContent></Card>}
      </div>
    </div>
  );
}
