"use client";

import { useState } from "react";
import {
  Dialog, DialogContent, DialogDescription,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";

import { Service } from "@/lib/types";
import { addItemOrderAction } from "@/actions/orders";

interface Props {
  services: Service[];
  orderId: string;
  onSuccess?: () => void;
}

export function AddItemForm({ services, orderId, onSuccess }: Props) {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleAddItem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const formElement = e.currentTarget;

    const amount = Number(
      (formElement.elements.namedItem("amount") as HTMLInputElement)?.value
    );

    if (!amount || amount <= 0) {
      alert("Quantidade inválida");
      setIsLoading(false);
      return;
    }

    if (!selectedService) {
      alert("Selecione um serviço");
      setIsLoading(false);
      return;
    }

    const result = await addItemOrderAction({
      orderservice_id: orderId,
      service_id: selectedService,
      amount,
    });

    setIsLoading(false);

    if (result.success) {
      setOpen(false);
      setSelectedService("");
      onSuccess?.();
    } else {
      alert(result.error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-brand-primary font-semibold">
          <Plus className="h-5 w-5 mr-2" />
          Adicionar Item
        </Button>
      </DialogTrigger>

      <DialogContent className="p-6 bg-app-card text-slate-800">
        <DialogHeader>
          <DialogTitle>Adicionar Item ao Pedido</DialogTitle>
          <DialogDescription>
            Selecione um serviço e a quantidade
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleAddItem}>
          <div>
            <Label>Serviço</Label>
            <Select
              value={selectedService}
              onValueChange={(value) => setSelectedService(value || "")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione um serviço" />
              </SelectTrigger>

              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    {service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Quantidade</Label>
            <Input
              name="amount"
              type="number"
              min="1"
              required
              placeholder="Digite a quantidade..."
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || !selectedService}
            className="w-full bg-brand-primary"
          >
            {isLoading ? "Adicionando..." : "Adicionar Item"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
