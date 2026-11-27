"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createOrderAction } from "@/actions/orders";

interface OrdersFormProps {
  onSuccess?: () => void;
}

export function OrdersForm({ onSuccess }: OrdersFormProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleCreateOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const formElement = e.currentTarget;

    const name = (
      formElement.elements.namedItem("name") as HTMLInputElement
    )?.value;
    const observation = (
      formElement.elements.namedItem("observation") as HTMLInputElement
    )?.value;

    const result = await createOrderAction({
      name,
      observation,
    });

    setIsLoading(false);

    if (result.success) {
      setOpen(false);
      onSuccess?.();
    } else {
      alert(result.error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-brand-primary hover:bg-brand-primary font-semibold">
          <Plus className="h-5 w-5 mr-2" />
          Novo Pedido
        </Button>
      </DialogTrigger>

      <DialogContent className="p-6 bg-app-card text-slate-800 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Criar novo pedido</DialogTitle>
          <DialogDescription>Preencha os dados do cliente</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleCreateOrder}>
          <div>
            <Label htmlFor="name" className="mb-2">
              Cliente
            </Label>
            <Input
              id="name"
              name="name"
              required
              placeholder="Digite o nome do cliente"
              className="border-app-border bg-app-background text-slate-800"
            />
          </div>

          <div>
            <Label htmlFor="observation" className="mb-2">
              Observação
            </Label>
            <Textarea
              id="observation"
              name="observation"
              placeholder="Digite a observação do pedido..."
              className="border-app-border bg-app-background text-slate-800 min-h-[100px]"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-brand-primary text-white hover:bg-brand-primary disabled:opacity-50"
          >
            {isLoading ? "Criando..." : "Criar pedido"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
