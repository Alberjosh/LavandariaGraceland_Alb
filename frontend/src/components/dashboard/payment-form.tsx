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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { Order } from "@/lib/types";
import { createPaymentAction } from "@/actions/payments";

interface PaymentFormProps {
  orders: Order[];
}

const PAYMENT_METHODS = [
  { value: "cash", label: "Dinheiro" },
  { value: "multicaixa", label: "Multicaixa" },
  { value: "transferencia", label: "Transferência" },
];

export function PaymentForm({ orders }: PaymentFormProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState("");
  const [methodPay, setMethodPay] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const pendingOrders = orders.filter((order) => !order.status);

  async function handleCreatePayment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    if (!selectedOrder || !methodPay) {
      setIsLoading(false);
      return;
    }

    const result = await createPaymentAction({
      methodPay,
      order_id: selectedOrder,
    });

    setIsLoading(false);

    if (result.success) {
      setOpen(false);
      setSelectedOrder("");
      setMethodPay("");
      router.refresh();
    } else {
      alert(result.error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-brand-primary hover:bg-brand-primary font-semibold">
          <Plus className="h-5 w-5 mr-2" />
          Pagamento
        </Button>
      </DialogTrigger>

      <DialogContent className="p-6 bg-app-card text-slate-800 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Pagar pedido</DialogTitle>
          <DialogDescription>Registre um novo pagamento</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleCreatePayment}>
          <div>
            <Label className="mb-2">Pedido</Label>
            <Select
              value={selectedOrder}
              onValueChange={(value) => setSelectedOrder(value || "")}
            >
              <SelectTrigger className="border-app-border bg-app-background text-slate-800">
                <SelectValue placeholder="Selecione o pedido" />
              </SelectTrigger>
              <SelectContent>
                {pendingOrders.map((order) => (
                  <SelectItem key={order.id} value={order.id}>
                    {order.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-2">Método de pagamento</Label>
            <Select
              value={methodPay}
              onValueChange={(value) => setMethodPay(value || "")}
            >
              <SelectTrigger className="border-app-border bg-app-background text-slate-800">
                <SelectValue placeholder="Selecione o método" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_METHODS.map((method) => (
                  <SelectItem key={method.value} value={method.value}>
                    {method.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={isLoading || !selectedOrder || !methodPay}
            className="w-full bg-brand-primary text-white hover:bg-brand-primary disabled:opacity-50"
          >
            {isLoading ? "Processando..." : "Confirmar pagamento"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
