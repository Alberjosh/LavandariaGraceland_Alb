"use client";
import { cn } from "@/lib/utils";
import { ShoppingCart, Package, DollarSign, LogOut, Home, User2, Settings, Waves, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth";
import { User } from "@/lib/types";

const commonItems = [{ title: "Início", href: "/dashboard", icon: Home }, { title: "Configurações", href: "/dashboard/config", icon: Settings }];
const clientItems = [{ title: "Os meus pedidos", href: "/dashboard/meus-pedidos", icon: ShoppingCart }, { title: "Serviços", href: "/dashboard/services", icon: Package }];
const staffItems = [{ title: "Pedidos", href: "/dashboard/pedidos", icon: ShoppingCart }, { title: "Serviços", href: "/dashboard/services", icon: Package }, { title: "Pagamentos", href: "/dashboard/payment", icon: DollarSign }];

export function Sidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const menuItems = [...commonItems, ...(user.role === "CLIENT" ? clientItems : staffItems), ...(user.role === "ADMIN" ? [{ title: "Utilizadores", href: "/dashboard/users", icon: Users }] : [])];
  const roleLabel = user.role === "ADMIN" ? "Administrador" : user.role === "STAFF" ? "Funcionário" : "Cliente";
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-slate-700/50 bg-app-sidebar text-slate-100 shadow-xl lg:flex">
      <div className="border-b border-slate-700/70 px-6 py-7">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300"><Waves className="h-6 w-6" /></div>
        <h2 className="text-xl font-bold tracking-tight text-white">Graceland <span className="text-cyan-300">Lavandaria</span></h2>
        <p className="mt-2 truncate text-sm text-slate-300">{user.name}</p>
        <p className="mt-1 text-xs text-cyan-300">{roleLabel}</p>
      </div>
      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map(({ title, href, icon: Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
          return <Link href={href} key={title} className={cn("flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all", active ? "bg-cyan-500 text-white shadow-lg shadow-cyan-950/30" : "text-slate-300 hover:bg-slate-700/70 hover:text-white")}><Icon className="h-5 w-5" />{title}</Link>;
        })}
      </nav>
      <div className="border-t border-slate-700/70 p-4"><form action={logoutAction}><Button type="submit" variant="ghost" className="w-full justify-start gap-3 rounded-xl text-slate-300 hover:bg-slate-700 hover:text-white"><LogOut className="h-5 w-5" />Sair</Button></form></div>
    </aside>
  );
}
