"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Pencil, Upload } from "lucide-react";
import { Service } from "@/lib/types";
import { updateServiceAction } from "@/actions/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function ServiceEditButton({ service }: { service: Service }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [price, setPrice] = useState((service.price / 100).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");

  function formatPriceInput(value: string) {
    const digits = value.replace(/\D/g, "");
    setPrice(digits ? (Number(digits) / 100).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    const form = new FormData(event.currentTarget);
    form.set("service_id", service.id);
    form.set("price", String(Math.round(Number(price.replace(/\./g, "").replace(",", ".")) * 100)));
    const result = await updateServiceAction(form);
    setPending(false);
    if (!result.success) { setError(result.error || "Erro ao atualizar serviço."); return; }
    setOpen(false); setPreview(null); router.refresh();
  }

  return <Dialog open={open} onOpenChange={(value) => { setOpen(value); if (!value) { setError(""); setPreview(null); } }}>
    <DialogTrigger asChild><Button type="button" size="icon" variant="outline" title="Editar serviço"><Pencil className="h-4 w-4" /></Button></DialogTrigger>
    <DialogContent className="max-h-[90vh] overflow-y-auto bg-white text-slate-800">
      <DialogHeader><DialogTitle>Editar serviço</DialogTitle><DialogDescription>Atualize os dados do serviço. A imagem é opcional.</DialogDescription></DialogHeader>
      <form onSubmit={submit} className="space-y-4">
        <div><Label htmlFor={`service-name-${service.id}`}>Nome</Label><Input id={`service-name-${service.id}`} name="name" defaultValue={service.name} minLength={2} required /></div>
        <div><Label htmlFor={`service-price-${service.id}`}>Preço (AOA)</Label><Input id={`service-price-${service.id}`} value={price} onChange={(e) => formatPriceInput(e.target.value)} required /></div>
        <div><Label htmlFor={`service-description-${service.id}`}>Descrição</Label><Textarea id={`service-description-${service.id}`} name="description" defaultValue={service.description} required /></div>
        <div className="space-y-2"><Label htmlFor={`service-file-${service.id}`}>Imagem</Label>
          <div className="relative h-36 w-full overflow-hidden rounded-lg bg-slate-100"> <Image src={preview || service.banner} alt={service.name} fill className="object-cover" /></div>
          <Input id={`service-file-${service.id}`} name="file" type="file" accept="image/png,image/jpeg,image/jpg" onChange={(e) => { const file = e.target.files?.[0]; if (file) { if (file.size > 5 * 1024 * 1024) { setError("A imagem deve ter no máximo 5 MB."); e.target.value = ""; return; } setError(""); setPreview(URL.createObjectURL(file)); } }} />
          <p className="text-xs text-slate-500"><Upload className="mr-1 inline h-3 w-3" /> PNG ou JPG, até 5 MB.</p>
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={pending} className="w-full bg-cyan-700 hover:bg-cyan-800">{pending ? "A guardar..." : "Guardar alterações"}</Button>
      </form>
    </DialogContent>
  </Dialog>;
}
