"use client";
import { cn } from "@/lib/utils";
import { ShoppingCart, Package, DollarSign, LogOut, Menu, Settings, Home, Waves, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { User } from "@/lib/types";

const commonItems = [{ title: "Início", href: "/dashboard", icon: Home }, { title: "Configurações", href: "/dashboard/config", icon: Settings }];
const clientItems = [{ title: "Os meus pedidos", href: "/dashboard/meus-pedidos", icon: ShoppingCart }, { title: "Serviços", href: "/dashboard/services", icon: Package }];
const staffItems = [{ title: "Pedidos", href: "/dashboard/pedidos", icon: ShoppingCart }, { title: "Serviços", href: "/dashboard/services", icon: Package }, { title: "Pagamentos", href: "/dashboard/payment", icon: DollarSign }];

export function MobileSidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuItems = [...commonItems, ...(user.role === "CLIENT" ? clientItems : staffItems), ...(user.role === "ADMIN" ? [{ title: "Utilizadores", href: "/dashboard/users", icon: Users }] : [])];
  return (
    <div className="lg:hidden">
      <header className="sticky top-0 z-50 border-b border-app-border bg-white/95 shadow-sm backdrop-blur"><div className="flex h-16 items-center justify-between px-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger><Menu className="h-6 w-6 text-slate-700" /></SheetTrigger>
          <SheetContent side="left" className="w-72 border-slate-700 bg-app-sidebar text-slate-100">
            <SheetHeader className="border-b border-slate-700 p-6 text-left"><div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300"><Waves className="h-5 w-5" /></div><SheetTitle className="text-xl font-bold text-white">Graceland <span className="text-cyan-300">Lavandaria</span></SheetTitle><p className="text-sm text-slate-300">{user.name}</p><p className="text-xs text-cyan-300">{user.role === "ADMIN" ? "Administrador" : user.role === "STAFF" ? "Funcionário" : "Cliente"}</p></SheetHeader>
            <nav className="flex flex-col space-y-2 p-4">{menuItems.map(({ title, href, icon: Icon }) => { const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`)); return <Link onClick={() => setOpen(false)} href={href} key={title} className={cn("flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-300", active ? "bg-cyan-500 text-white" : "hover:bg-slate-700 hover:text-white")}><Icon className="h-5 w-5" />{title}</Link>; })}</nav>
            <div className="absolute bottom-0 w-full border-t border-slate-700 p-4"><form action={logoutAction}><Button type="submit" variant="ghost" className="w-full justify-start gap-3 text-slate-300 hover:bg-slate-700 hover:text-white"><LogOut className="h-5 w-5" />Sair</Button></form></div>
          </SheetContent>
        </Sheet>
        <h1 className="text-lg font-bold tracking-tight text-slate-800">Graceland <span className="text-cyan-700">Lavandaria</span></h1><div className="w-10" />
      </div></header>
    </div>
  );
}
