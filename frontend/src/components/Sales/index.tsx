import { CircleDollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { User } from "@/lib/types";

interface SalesProps {
  clients: User[];
}

export function Sales({ clients }: SalesProps) {
  return (
    <Card className="flex-1 bg-app-card border-app-border text-slate-800">
      <CardHeader>
        <div className="flex items-center justify-center">
          <CardTitle className="text-lg sm:text-xl text-slate-500">
            Últimos Clientes
          </CardTitle>
          <CircleDollarSign className="ml-auto w-4 h-4" />
        </div>
        <CardDescription>Usuários registrados recentemente</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {clients.length > 0 ? (
          clients.map((client) => (
            <article key={client.id} className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-brand-primary text-white text-xs">
                  {client.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm sm:text-base font-semibold">
                  {client.name}
                </p>
                <span className="text-[12px] sm:text-sm text-slate-500">
                  {client.email}
                </span>
              </div>
            </article>
          ))
        ) : (
          <p className="text-slate-500 text-sm">Nenhum cliente registrado</p>
        )}
      </CardContent>
    </Card>
  );
}
