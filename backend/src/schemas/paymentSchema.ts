import { z } from "zod"

export const createPaymentSchema = z.object({
    body: z.object({
        methodPay: z.string().min(1, { message: "O metodo de pagamento e obrigatorio" }),
        order_id: z.string().min(1, { message: "O ID do pedido e obrigatorio" }),
    }),
});

export const detailPaymentSchema = z.object({
    query: z.object({
        payment_id: z
        .string({ message: "Pyment ID deve ser uma string" }),
    
})
});

export const listPaymentSchema = z.object({
    query: z.object({
        disabled: z
        .enum(["true", "false"], { message: "O parametro disabled deve ser 'true' ou 'false' ", })
        .optional()
        .default("false")
        .transform((val) => val === "true"),

        status: z
        .enum(["true", "false"], { message: "O parametro status deve ser 'true' ou 'false' ", })
        .optional()
        .default("false")
        .transform((val) => val === "true"),
    
})
});
