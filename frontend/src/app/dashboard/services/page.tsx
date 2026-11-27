import { apiClient } from "@/lib/api";
import { getToken, requiredUser, requiredStaff } from "@/lib/auth";
import { Service } from "@/lib/types";
import { ServiceForm } from "@/components/dashboard/service-form";
import { ServiceEditButton } from "@/components/dashboard/service-edit-button";
import { DeleteButtonService } from "@/components/dashboard/delete-button";
import { ClientOrderForm } from "@/components/dashboard/client-orders";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { Package } from "lucide-react";
import Image from "next/image";
import { formatPrice } from "@/lib/format";

export default async function Services() {
  const currentUser = await requiredUser();
  const token = await getToken();
  const services = await apiClient<Service[]>("/services", { token: token!, cache: "no-store" });

  if (currentUser.role === "CLIENT") return <ClientOrderForm services={services} />;

  const staff = await requiredStaff();
  return <div className="space-y-4 sm:space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Serviços</h1><p className="mt-1 text-sm sm:text-base">Gerencie os serviços da lavandaria.</p></div>{staff.role === "ADMIN" && <ServiceForm />}</div>
    {services.length ? <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => <Card key={service.id} className="overflow-hidden border-app-border bg-app-card text-slate-800"><div className="relative h-48 w-full"><Image src={service.banner} alt={service.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" /></div><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Package className="h-5 w-5" />{service.name}{staff.role === "ADMIN" && <div className="ml-auto flex gap-2"><ServiceEditButton service={service} /><DeleteButtonService serviceId={service.id} /></div>}</CardTitle></CardHeader><CardContent className="space-y-2"><p className="line-clamp-2 text-sm text-slate-500">{service.description}</p><p className="border-t border-app-border pt-2 text-lg font-bold text-brand-primary">{formatPrice(service.price)}</p></CardContent></Card>)}</div> : <p className="py-12 text-center text-slate-500">Nenhum serviço cadastrado.</p>}
  </div>;
}
