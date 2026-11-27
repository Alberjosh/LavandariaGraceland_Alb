"use client";

import { useMemo, useState } from "react";
import { Order, Service } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Filter, Search } from "lucide-react";
import { formatPrice } from "@/lib/format";

export function DashboardFilters({ orders, services: registeredServices }: { orders: Order[]; services: Service[] }) {
  const [client, setClient] = useState("all");
  const [service, setService] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState("all");

  const clients = useMemo(() => Array.from(new Set(orders.map((o) => o.name?.trim()).filter((name): name is string => Boolean(name)))).sort((a, b) => a.localeCompare(b, "pt")), [orders]);
  const services = useMemo(() => Array.from(new Set([...registeredServices.map((item) => item.name), ...orders.flatMap((o) => o.itemOrderServices?.map((item) => item.service.name) ?? [])])).sort((a, b) => a.localeCompare(b, "pt")), [orders, registeredServices]);

  const filtered = useMemo(() => orders.filter((order) => {
    const orderDate = order.createAt ? new Date(order.createAt) : null;
    const afterStart = !startDate || (orderDate !== null && orderDate >= new Date(`${startDate}T00:00:00`));
    const beforeEnd = !endDate || (orderDate !== null && orderDate <= new Date(`${endDate}T23:59:59.999`));
    const hasService = service === "all" || order.itemOrderServices?.some((item) => item.service.name === service);
    const matchesStatus = status === "all" || (status === "finished" ? order.status : !order.status);
    return (client === "all" || order.name === client) && afterStart && beforeEnd && hasService && matchesStatus;
  }).sort((a, b) => new Date(b.createAt || 0).getTime() - new Date(a.createAt || 0).getTime()), [orders, client, service, startDate, endDate, status]);

  const total = filtered.reduce((sum, order) => sum + (order.itemOrderServices ?? []).reduce((itemsTotal, item) => itemsTotal + item.service.price * item.amount, 0), 0);

  function clearFilters() { setClient("all"); setService("all"); setStartDate(""); setEndDate(""); setStatus("all"); }

  return <Card className="border-slate-200 bg-white text-slate-800 shadow-sm">
    <CardHeader><div className="flex items-center gap-2"><Filter className="h-5 w-5 text-cyan-700" /><CardTitle className="text-lg">Filtrar pedidos</CardTitle></div><CardDescription>Consulte os pedidos por cliente, período, serviço e estado.</CardDescription></CardHeader>
    <CardContent className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <label className="space-y-1 text-sm font-medium">Cliente<select value={client} onChange={(e) => setClient(e.target.value)} className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 font-normal"><option value="all">Todos os clientes</option>{clients.map((name) => <option key={name} value={name}>{name}</option>)}</select></label>
        <label className="space-y-1 text-sm font-medium">Data inicial<Input type="date" value={startDate} max={endDate || undefined} onChange={(e) => setStartDate(e.target.value)} /></label>
        <label className="space-y-1 text-sm font-medium">Data final<Input type="date" value={endDate} min={startDate || undefined} onChange={(e) => setEndDate(e.target.value)} /></label>
        <label className="space-y-1 text-sm font-medium">Serviço<select value={service} onChange={(e) => setService(e.target.value)} className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 font-normal"><option value="all">Todos os serviços</option>{services.map((name) => <option key={name} value={name}>{name}</option>)}</select></label>
        <label className="space-y-1 text-sm font-medium">Estado<select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 font-normal"><option value="all">Todos os estados</option><option value="finished">Concluídos</option><option value="open">Em andamento</option></select></label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-slate-100 py-3"><div className="flex flex-wrap gap-5 text-sm"><span><strong>{filtered.length}</strong> pedido(s)</span><span>Total dos serviços: <strong className="text-cyan-800">{formatPrice(total)}</strong></span></div><button type="button" onClick={clearFilters} className="text-sm font-semibold text-cyan-800 hover:underline">Limpar filtros</button></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead><tr className="border-b border-slate-200 text-xs uppercase text-slate-500"><th className="px-3 py-3">Cliente</th><th className="px-3 py-3">Serviços</th><th className="px-3 py-3">Data</th><th className="px-3 py-3">Estado</th><th className="px-3 py-3 text-right">Total</th></tr></thead><tbody>
        {filtered.map((order) => { const orderTotal = (order.itemOrderServices ?? []).reduce((sum, item) => sum + item.service.price * item.amount, 0); return <tr key={order.id} className="border-b border-slate-100 last:border-0"><td className="px-3 py-3 font-medium">{order.name || "Cliente não identificado"}</td><td className="px-3 py-3 text-slate-600">{order.itemOrderServices?.map((item) => `${item.service.name} (${item.amount})`).join(", ") || "—"}</td><td className="px-3 py-3 text-slate-600">{order.createAt ? new Date(order.createAt).toLocaleDateString("pt-PT") : "—"}</td><td className="px-3 py-3"><span className={`rounded-full px-2 py-1 text-xs font-medium ${order.status ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{order.status ? "Concluído" : "Em andamento"}</span></td><td className="px-3 py-3 text-right font-semibold">{formatPrice(orderTotal)}</td></tr>; })}
        {filtered.length === 0 && <tr><td colSpan={5} className="px-3 py-10 text-center text-slate-500"><Search className="mx-auto mb-2 h-5 w-5" />Nenhum pedido encontrado para os filtros selecionados.</td></tr>}
      </tbody></table></div>
    </CardContent>
  </Card>;
}
