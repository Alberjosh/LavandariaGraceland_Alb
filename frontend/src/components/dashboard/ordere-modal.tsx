import { apiClient } from "@/lib/api";
import { Order, Service } from "@/lib/types";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { finishOrderAction, sendOrderAction } from "@/actions/orders";
import { AddItemForm } from "./addItem-form";
import { Printer, CheckCircle2, Clock3 } from "lucide-react";

interface OrderModalProps {
  orderId: string | null;
  onClose: () => Promise<void>;
  token: string;
  services: Service[];
}

export function OrderModal({ onClose, orderId, token, services }: OrderModalProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchOrder = async () => {
    if (!orderId) {
      setOrder(null);
      return;
    }

    try {
      setLoading(true);

      const response = await apiClient<Order>(
        `/order/detail?order_id=${orderId}`,
        {
          method: "GET",
          token,
        }
      );

      setOrder(response);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const calculateTotal = () => {
    if (!order?.itemOrderServices) return 0;
    return order.itemOrderServices.reduce((total, item) => {
      return total + item.service.price * item.amount;
    }, 0);
  };

  const handleFinishOrder = async () => {
    if (!orderId) return;

    setActionLoading(true);
    const result = await finishOrderAction(orderId);
    setActionLoading(false);

    if (!result.success) {
      alert(result.error);
      return;
    }

    await fetchOrder();
  };

  const handleSendOrder = async () => {
    if (!orderId || !order?.name) return;

    setActionLoading(true);
    const result = await sendOrderAction({
      order_id: orderId,
      name: order.name,
    });
    setActionLoading(false);

    if (!result.success) {
      alert(result.error);
      return;
    }

    await fetchOrder();
  };

  const isDraft = order?.draft === true;
  const isFinished = order?.status === true;
  const latestPayment = order?.payments?.[0];

  const formatReceiptDate = (value?: string | null) => {
    if (!value) return "Não definida";
    return new Intl.DateTimeFormat("pt-PT", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Africa/Luanda",
    }).format(new Date(value));
  };

  const paymentMethodLabel = (method?: string) => {
    if (!method) return "Não informado";
    const labels: Record<string, string> = {
      cash: "Dinheiro",
      multicaixa: "Multicaixa",
      transferencia: "Transferência bancária",
    };
    return labels[method] || method;
  };

  return (
    <Dialog open={orderId !== null} onOpenChange={() => onClose()}>
      <DialogContent className="p-6 bg-app-card text-slate-800 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Detalhe do pedido
          </DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <p className="text-slate-500">Carregando...</p>
          </div>
        ) : order ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Cliente</p>
                <p className="text-lg font-semibold">
                  {order.name || "Sem nome"}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Status</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full font-medium text-xs ${
                    isFinished
                      ? "bg-green-500/20 text-green-500"
                      : isDraft
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "bg-orange-500/20 text-orange-500"
                  }`}
                >
                  {isFinished ? "Finalizado" : isDraft ? "Rascunho" : "Em produção"}
                </span>
              </div>
            </div>

            {isDraft && !isFinished && orderId && (
              <AddItemForm
                services={services}
                orderId={orderId}
                onSuccess={fetchOrder}
              />
            )}

            <div>
              <h3 className="text-lg font-semibold mb-3">Itens do pedido</h3>
              <div className="space-y-3">
                {order.itemOrderServices && order.itemOrderServices.length > 0 ? (
                  order.itemOrderServices.map((item) => {
                    const subtotal = item.service.price * item.amount;
                    return (
                      <div
                        key={item.id}
                        className="bg-app-background rounded-lg p-4 border border-app-border"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-semibold text-base mb-1">
                              {item.service.name}
                            </h4>
                            <p className="text-sm text-slate-500">
                              {item.service.description}
                            </p>
                            <p className="text-sm text-slate-500 mt-2">
                              {formatPrice(item.service.price)} x {item.amount}
                            </p>
                          </div>
                          <div className="text-right ml-4">
                            <p className="font-semibold text-lg">
                              {formatPrice(subtotal)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-slate-500 text-center py-4">
                    Nenhum item no pedido
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-app-border pt-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">Total</span>
                <span className="text-2xl font-bold text-brand-primary">
                  {formatPrice(calculateTotal())}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-app-border bg-app-background p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                {latestPayment?.status === "paid" ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                ) : (
                  <Clock3 className="h-5 w-5 text-amber-600 mt-0.5" />
                )}
                <div>
                  <p className="font-semibold text-sm">
                    {latestPayment?.status === "paid" ? "Pagamento registado" : "Pagamento não registado"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {latestPayment
                      ? `${paymentMethodLabel(latestPayment.methodPay)} · ${formatReceiptDate(latestPayment.createAt)}`
                      : "O comprovativo não confirma pagamento. Registe o pagamento para emitir essa confirmação."}
                  </p>
                </div>
              </div>
              <Button type="button" onClick={() => window.print()} disabled={!order.itemOrderServices?.length} className="bg-brand-primary hover:bg-brand-primary/90 text-white shrink-0">
                <Printer className="h-4 w-4 mr-2" />
                Imprimir comprovativo
              </Button>
            </div>

            <section className="receipt-print-area" aria-label="Comprovativo do pedido">
              <div className="receipt-header">
                <div className="receipt-brand-mark">G</div>
                <div>
                  <h1>LAVANDARIA GRACELAND</h1>
                  <p>{latestPayment?.status === "paid" ? "Recibo de pagamento" : "Comprovativo de pedido de serviços"}</p>
                </div>
                <div className="receipt-status">
                  {latestPayment?.status === "paid" ? "PAGO" : "POR PAGAR"}
                </div>
              </div>

              <div className="receipt-meta">
                <div><span>{latestPayment?.status === "paid" ? "N.º do recibo" : "N.º do pedido"}</span><strong>{(latestPayment?.id || order.id).slice(0, 8).toUpperCase()}</strong></div>
                <div><span>Data de emissão</span><strong>{formatReceiptDate(new Date().toISOString())}</strong></div>
                <div><span>Data do pedido</span><strong>{formatReceiptDate(order.createAt)}</strong></div>
                <div><span>Estado do pedido</span><strong>{isFinished ? "Finalizado" : isDraft ? "Rascunho" : "Em produção"}</strong></div>
              </div>

              <div className="receipt-customer">
                <span>Cliente</span>
                <strong>{order.name || "Não identificado"}</strong>
              </div>

              <table className="receipt-table">
                <thead><tr><th>Descrição</th><th>Qtd.</th><th>Preço unit.</th><th>Subtotal</th></tr></thead>
                <tbody>
                  {order.itemOrderServices?.map((item) => (
                    <tr key={item.id}>
                      <td>{item.service.name}</td>
                      <td>{item.amount}</td>
                      <td>{formatPrice(item.service.price)}</td>
                      <td>{formatPrice(item.service.price * item.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="receipt-total"><span>Total do pedido</span><strong>{formatPrice(calculateTotal())}</strong></div>

              {order.observation && (
                <div className="receipt-observation"><strong>Observações:</strong> {order.observation}</div>
              )}
              {order.dataEntrega && (
                <div className="receipt-observation"><strong>Previsão de entrega:</strong> {formatReceiptDate(order.dataEntrega)}</div>
              )}

              <div className="receipt-payment">
                <strong>Informação de pagamento</strong>
                {latestPayment ? (
                  <>
                    <p>Método: {paymentMethodLabel(latestPayment.methodPay)} · Estado: {latestPayment.status === "paid" ? "Pago" : latestPayment.status}</p>
                    <p>Valor registado: {formatPrice(latestPayment.amount)}</p>
                  </>
                ) : (
                  <p>Sem pagamento registado. Este documento comprova apenas a recepção do pedido, não o pagamento.</p>
                )}
              </div>

              <footer className="receipt-footer">
                <p>Obrigado pela preferência!</p>
                <span>Lavandaria Graceland · Documento gerado pelo sistema</span>
              </footer>
            </section>
          </div>
        ) : null}

        <DialogFooter className="flex gap-3 sm:gap-3">
          <Button
            variant="outline"
            onClick={() => onClose()}
            className="flex-1 border-app-border hover:bg-transparent bg-transparent text-slate-800 hover:text-slate-800"
          >
            Fechar
          </Button>

          {isDraft && !isFinished && (
            <Button
              className="flex-1 bg-yellow-600 hover:bg-yellow-600/90 text-white font-semibold"
              disabled={actionLoading || loading}
              onClick={handleSendOrder}
            >
              Enviar para produção
            </Button>
          )}

          {!isDraft && !isFinished && (
            <Button
              className="flex-1 bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold"
              disabled={actionLoading || loading}
              onClick={handleFinishOrder}
            >
              Finalizar pedido
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
