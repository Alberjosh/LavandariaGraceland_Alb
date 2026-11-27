import ChartOverview from "@/components/chart";
import { Sales } from "@/components/Sales";
import { DashboardFilters } from "@/components/dashboard/dashboard-filters";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { Order, Payments, User, Service } from "@/lib/types";
import { BadgeDollarSign, DollarSign, Percent, Users } from "lucide-react";
import { requiredUser } from "@/lib/auth";
import {
  getDashboardStats,
  getMonthlySalesData,
  getRecentClients,
} from "@/lib/dashboard";

export default async function Dashboard() {
  const user = await requiredUser();
  if (user.role === "CLIENT") {
    const token = await getToken();
    const orders = await apiClient<Order[]>("/client/orders", { token: token!, cache: "no-store" });
    const active = orders.filter((order) => !order.status).length;
    const completed = orders.filter((order) => order.status).length;
    return <div className="mx-auto max-w-5xl space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Bem-vindo(a), {user.name}</h1><p className="mt-1 text-slate-500">Faça os seus pedidos e acompanhe as suas roupas em tempo real.</p></div>
      <section className="grid gap-4 sm:grid-cols-3">
        <Card className="border-slate-200 bg-white"><CardHeader><CardDescription>Total de pedidos</CardDescription><CardTitle className="text-3xl">{orders.length}</CardTitle></CardHeader></Card>
        <Card className="border-slate-200 bg-white"><CardHeader><CardDescription>Em tratamento</CardDescription><CardTitle className="text-3xl text-amber-600">{active}</CardTitle></CardHeader></Card>
        <Card className="border-slate-200 bg-white"><CardHeader><CardDescription>Concluídos</CardDescription><CardTitle className="text-3xl text-emerald-600">{completed}</CardTitle></CardHeader></Card>
      </section>
      <Card className="border-slate-200 bg-white"><CardHeader><CardTitle>A sua área de cliente</CardTitle><CardDescription>Escolha um serviço para fazer um pedido ou consulte o acompanhamento das suas roupas.</CardDescription></CardHeader><CardContent className="flex flex-wrap gap-3"><a href="/dashboard/services" className="rounded-lg bg-cyan-700 px-5 py-3 font-semibold text-white hover:bg-cyan-800">Ver serviços e pedir</a><a href="/dashboard/meus-pedidos" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50">Acompanhar os meus pedidos</a></CardContent></Card>
      <div><h2 className="mb-3 text-lg font-semibold text-slate-800">Pedidos recentes</h2>{orders.slice(0,4).map(order => <div key={order.id} className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"><div><p className="font-semibold text-slate-800">Pedido #{order.id.slice(0,8).toUpperCase()}</p><p className="text-sm text-slate-500">{new Date(order.createAt).toLocaleDateString("pt-PT")} · {order.itemOrderServices?.length ?? 0} serviço(s)</p></div><span className={order.status ? "rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700" : "rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-700"}>{order.status ? "Concluído" : "Em tratamento"}</span></div>)}{orders.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500">Ainda não tem pedidos. Consulte os serviços para fazer o seu primeiro pedido.</p>}</div>
    </div>;
  }
  const token = await getToken();

  const [payments, orders, users, services] = await Promise.all([
    apiClient<Payments[]>("/payments", { token: token! }),
    apiClient<Order[]>("/orders", { token: token! }),
    user.role === "ADMIN" ? apiClient<User[]>("/users", { token: token! }) : Promise.resolve([] as User[]),
    apiClient<Service[]>("/services", { token: token! }),
  ]);

  const stats = getDashboardStats(payments, orders, users);
  const chartData = getMonthlySalesData(payments);
  const recentClients = getRecentClients(users);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Painel de controlo</h1>
          <p className="mt-1 text-sm text-slate-500 sm:text-base">Acompanhe os pedidos, clientes e resultados da lavandaria.</p>
        </div>

        
      </div>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="bg-white border-slate-200 text-slate-800 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-center">
              <CardTitle className="text-sm font-semibold text-slate-500 select-none">
                Total Vendas
              </CardTitle>
              <DollarSign className="ml-auto w-4 h-4" />
            </div>
            <CardDescription>Total vendas em 90 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              {stats.formattedSales}
            </p>
          </CardContent>
        </Card>
{user.role === "ADMIN" && (
        <Card className="bg-white border-slate-200 text-slate-800 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-center">
              <CardTitle className="text-sm font-semibold text-slate-500 select-none">Novos Clientes</CardTitle>
              <Users className="ml-auto w-4 h-4" />
            </div>
            <CardDescription>Novos clientes em 30 dias</CardDescription>
          </CardHeader>
          <CardContent><p className="text-2xl font-bold tracking-tight text-slate-900">{stats.newClients30Days}</p></CardContent>
        </Card>
        )}
        <Card className="bg-white border-slate-200 text-slate-800 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-center">
              <CardTitle className="text-sm font-semibold text-slate-500 select-none">
                Pedidos
              </CardTitle>
              <Percent className="ml-auto w-4 h-4" />
            </div>
            <CardDescription>Total de pedidos hoje</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tracking-tight text-slate-900">{stats.ordersToday}</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-slate-200 text-slate-800 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-center">
              <CardTitle className="text-sm font-semibold text-slate-500 select-none">
                Total pedidos
              </CardTitle>
              <BadgeDollarSign className="ml-auto w-4 h-4" />
            </div>
            <CardDescription>Total pedidos em 30 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tracking-tight text-slate-900">{stats.orders30Days}</p>
          </CardContent>
        </Card>
      </section>

      <DashboardFilters orders={orders} services={services} />

      <section className="mt-2 flex flex-col gap-5 xl:flex-row">
        <ChartOverview data={chartData} />
        {user.role === "ADMIN" && <Sales clients={recentClients} />}
      </section>
    </div>
  );
}
