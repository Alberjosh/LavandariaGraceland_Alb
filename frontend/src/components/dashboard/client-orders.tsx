"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Service, Order } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { createClientOrderAction } from "@/actions/client-orders";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Clock3, Package, Plus, ShoppingBag } from "lucide-react";

export function ClientOrderForm({ services }: { services: Service[] }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [observation, setObservation] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const selected = useMemo(() => services.filter((s) => (quantities[s.id] ?? 0) > 0), [services, quantities]);
  const total = selected.reduce((sum, s) => sum + s.price * quantities[s.id], 0);

  async function submit() {
    if (!selected.length) return alert("Selecione pelo menos um serviço.");
    setLoading(true);
    const result = await createClientOrderAction({
      observation,
      items: selected.map((s) => ({ service_id: s.id, amount: quantities[s.id] })),
    });
    setLoading(false);
    if (!result.success) return alert(result.error);
    setQuantities({});
    setObservation("");
    alert("Pedido enviado com sucesso! Pode acompanhar o estado na área Os meus pedidos.");
    router.push("/dashboard/meus-pedidos");
    router.refresh();
  }

  return <div className="space-y-6">
    <div><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Faça o seu pedido</h1><p className="mt-1 text-slate-500">Escolha os serviços e indique a quantidade de peças ou conjuntos.</p></div>
    {services.length === 0 ? <p className="rounded-xl border border-dashed p-8 text-center text-slate-500">Não existem serviços disponíveis neste momento.</p> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => <Card key={service.id} className="overflow-hidden border-slate-200 bg-white">
        {service.banner && <div className="h-40 bg-slate-100"><img src={service.banner} alt={service.name} className="h-full w-full object-cover" /></div>}
        <CardHeader><CardTitle className="text-lg">{service.name}</CardTitle><CardDescription>{service.description}</CardDescription></CardHeader>
        <CardContent className="flex items-center justify-between gap-3">
          <span className="font-bold text-cyan-800">{formatPrice(service.price)}</span>
          <div className="flex items-center gap-2"><Button type="button" variant="outline" size="sm" disabled={!quantities[service.id]} onClick={() => setQuantities((q) => ({ ...q, [service.id]: Math.max(0, (q[service.id] ?? 0) - 1) }))}>−</Button><span className="min-w-5 text-center font-semibold">{quantities[service.id] ?? 0}</span><Button type="button" size="sm" onClick={() => setQuantities((q) => ({ ...q, [service.id]: (q[service.id] ?? 0) + 1 }))}><Plus className="h-4 w-4" /></Button></div>
        </CardContent>
      </Card>)}
    </div>}
    <Card className="border-slate-200 bg-white"><CardHeader><CardTitle>Resumo do pedido</CardTitle><CardDescription>{selected.length} serviço(s) selecionado(s)</CardDescription></CardHeader><CardContent className="space-y-4">
      {selected.map((s) => <div key={s.id} className="flex justify-between text-sm"><span>{s.name} × {quantities[s.id]}</span><strong>{formatPrice(s.price * quantities[s.id])}</strong></div>)}
      <div><label className="mb-2 block text-sm font-medium" htmlFor="client-observation">Observações (opcional)</label><Textarea id="client-observation" value={observation} onChange={(e) => setObservation(e.target.value)} placeholder="Ex.: roupa delicada, nódoas específicas, preferência de entrega..." /></div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"><p className="text-lg font-bold">Total estimado: {formatPrice(total)}</p><Button disabled={loading || !selected.length} onClick={submit} className="bg-cyan-700 hover:bg-cyan-800">{loading ? "A enviar..." : "Enviar pedido"}</Button></div>
      <p className="text-xs text-slate-500">O valor é uma estimativa com base nos serviços selecionados. A lavandaria poderá confirmar os detalhes ao receber as roupas.</p>
    </CardContent></Card>
  </div>;
}

export function ClientOrdersList({ orders }: { orders: Order[] }) {
  return <div className="space-y-5">
    <div><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Os meus pedidos</h1><p className="mt-1 text-slate-500">Acompanhe o andamento das suas roupas e consulte os pedidos anteriores.</p></div>
    {orders.length === 0 ? <Card className="border-dashed bg-white"><CardContent className="flex flex-col items-center py-12 text-center"><ShoppingBag className="mb-3 h-10 w-10 text-slate-400" /><p className="font-semibold text-slate-700">Ainda não fez nenhum pedido</p><p className="mt-1 text-sm text-slate-500">Quando enviar um pedido, poderá acompanhar o estado nesta página.</p><a href="/dashboard/services" className="mt-4 rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white">Escolher serviços</a></CardContent></Card> : <div className="space-y-4">
      {orders.map((order) => {
        const done = order.status;
        const total = (order.itemOrderServices ?? []).reduce((sum, item) => sum + item.amount * item.service.price, 0);
        return <Card key={order.id} className="border-slate-200 bg-white"><CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0"><div><CardTitle className="text-lg">Pedido #{order.id.slice(0, 8).toUpperCase()}</CardTitle><CardDescription>Enviado em {new Date(order.createAt).toLocaleDateString("pt-PT")}</CardDescription></div><span className={done ? "inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700" : "inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700"}>{done ? <CheckCircle2 className="h-4 w-4" /> : <Clock3 className="h-4 w-4" />}{done ? "Concluído" : "Em tratamento"}</span></CardHeader>
          <CardContent className="space-y-3"><div className="space-y-2">{(order.itemOrderServices ?? []).map((item) => <div key={item.id} className="flex items-center justify-between gap-3 text-sm"><span className="flex items-center gap-2 text-slate-700"><Package className="h-4 w-4 text-slate-400" />{item.service.name} × {item.amount}</span><strong>{formatPrice(item.service.price * item.amount)}</strong></div>)}</div><div className="flex flex-wrap justify-between gap-2 border-t pt-3 text-sm"><span className="text-slate-500">Total estimado</span><strong>{formatPrice(total)}</strong></div>{order.observation && <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600"><strong>Observação:</strong> {order.observation}</p>}{order.dataEntrega && <p className="text-sm text-slate-600">Previsão/entrega: {new Date(order.dataEntrega).toLocaleDateString("pt-PT")}</p>}</CardContent>
        </Card>;
      })}
    </div>}
  </div>;
}
