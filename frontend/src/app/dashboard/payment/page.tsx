import { PaymentForm } from "@/components/dashboard/payment-form";
import { apiClient } from "@/lib/api";
import { getToken, requiredStaff } from "@/lib/auth";
import { Payments, Order } from "@/lib/types";
import { Package } from "lucide-react";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

const METHOD_LABELS: Record<string, string> = {
  cash: "Dinheiro",
  multicaixa: "Multicaixa",
  transferencia: "Transferência",
};

const STATUS_LABELS: Record<string, string> = {
  paid: "Pago",
  pending: "Pendente",
  canceled: "Cancelado",
};

export default async function Payment() {
  await requiredStaff();
  const token = await getToken();

  const payments = await apiClient<Payments[]>("/payments", {
    token: token!,
  });

  const orders = await apiClient<Order[]>("/orders", {
    token: token!,
  });

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Pagamentos
          </h1>
          <p className="text-sm sm:text-base mt-1">Gerencie os pagamentos</p>
        </div>

        <PaymentForm orders={orders} />
      </div>

      {payments.length !== 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {payments.map((payment) => (
            <Card
              key={payment.id}
              className="bg-app-card border-app-border transition-shadow hover:shadow-md text-slate-800 overflow-hidden"
            >
              <CardHeader>
                <CardTitle className="gap-2 flex items-center justify-between text-base md:text-lg">
                  <div className="flex flex-row gap-2 items-center">
                    <Package className="w-5 h-5" />
                    <span>
                      {STATUS_LABELS[payment.status] || payment.status}
                    </span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {METHOD_LABELS[payment.methodPay] || payment.methodPay}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-brand-primary font-bold text-lg">
                  {formatPrice(payment.amount)}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-app-border">
                  {payment.orderservice && (
                    <span className="text-xs bg-app-background px-2 py-1 rounded">
                      {payment.orderservice.name}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {payments.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 mx-auto text-slate-500 mb-4" />
          <p className="text-slate-500 text-lg">Nenhum pagamento registrado</p>
          <p className="text-slate-500 text-sm mt-2">
            Registre o primeiro pagamento de um pedido
          </p>
        </div>
      )}
    </div>
  );
}
