"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";
import { Order, Service } from "@/lib/types";
import { apiClient } from "@/lib/api";
import { Card, CardTitle, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import { EyeIcon } from "lucide-react";
import { OrderModal } from "@/components/dashboard/ordere-modal";
import { OrdersForm } from "./order-form";

interface OrdersProps {
  token: string;
}

export function Orders({ token }: OrdersProps) {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<null | string>(null);
  const [services, setServices] = useState<Service[]>([]);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const [ordersRes, servicesRes] = await Promise.all([
        apiClient<Order[]>("/orders", {
          method: "GET",
          token,
        }),
        apiClient<Service[]>("/services", {
          method: "GET",
          token,
        }),
      ]);

      const pendingOrders = ordersRes.filter((order) => !order.status);

      setOrders(pendingOrders);
      setServices(servicesRes);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const calculateOrderTotal = (order: Order) => {
    if (!order.itemOrderServices) return 0;

    return order.itemOrderServices.reduce((total, item) => {
      return total + item.service.price * item.amount;
    }, 0);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Pedidos</h1>
          <p className="text-sm sm:text-base mt-1">
            Gerencie os pedidos da lavandaria
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <OrdersForm onSuccess={fetchOrders} />

          <Button
            className="bg-brand-primary text-slate-800 hover:bg-brand-primary"
            onClick={fetchOrders}
          >
            <RefreshCcw className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {loading ? (
        <div>
          <p className="text-center text-slate-500">Carregando pedidos...</p>
        </div>
      ) : orders.length === 0 ? (
        <div>
          <p className="text-center text-slate-500">Nenhum pedido encontrado.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <Card
              key={order.id}
              className="bg-app-card border-app-border text-slate-800"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg lg:text-xl font-bold">
                    {order.name}
                  </CardTitle>

                  <Badge variant="secondary" className="text-xs select-none">
                    {order.draft ? "Rascunho" : "Produção"}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3 sm:space-y-4 mt-auto">
                <div>
                  {order.itemOrderServices && order.itemOrderServices.length > 0 && (
                    <div className="space-y-1">
                      {order.itemOrderServices.slice(0, 2).map((item) => (
                        <p
                          key={item.id}
                          className="text-xs sm:text-sm text-slate-500 truncate"
                        >
                          • {item.amount}x {item.service.name}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col xl:flex-row items-center justify-between pt-4 border-t border-app-border gap-3">
                  <div className="self-start">
                    <p className="text-sm md:text-base text-slate-500">Total</p>
                    <p className="text-base font-bold text-brand-primary">
                      {formatPrice(calculateOrderTotal(order))}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    className="bg-brand-primary hover:bg-brand-primary w-full xl:w-auto"
                    onClick={() => setSelectedOrder(order.id)}
                  >
                    <EyeIcon className="w-5 h-5" />
                    Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <OrderModal
        orderId={selectedOrder}
        onClose={async () => {
          setSelectedOrder(null);
          await fetchOrders();
        }}
        token={token}
        services={services}
      />
    </div>
  );
}
