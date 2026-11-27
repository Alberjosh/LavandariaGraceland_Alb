import {z} from "zod"

export const createOrderSchema = z.object({
    body: z.object({
        name: z.string(),
        observation: z.string().optional(),
    })
})

import { z } from "zod"

export const addItemSchema = z.object({
    body: z.object({
        orderservice_id: z.string({message: "Order deve ser uma string"}).min(1, "A orderservice_id deve ser obrigatorio"),
         service_id: z.string({message: "servico deve ser uma string"}).min(1, "A service_id deve ser obrigatorio"),
         amount: z.coerce.number().int("Quantidade deve ser um numero inteiro").positive("Quantidade deve ser um nemero positivo"),
    })
})

export const removeItemSchema = z.object({
    query: z.object({
        item_id: z
        .string({message: "Item ID deve ser uma string" })
        .min(1, "O item_id e obrigatorio"),
    }),
});

export const detailOrderSchema = z.object({
    query: z.object({
        order_id: z
        .string({ message: "Order ID deve ser uma string" })
        .min(1, "O order_id e obrigatorio"),
    }),
});

export const sendOrderSchema = z.object({
    body: z.object({
        order_id: z.string({message: "ID do pedido precisa ser uma string"}),
        name: z.string({message: "Nome do usuario precisa ser uma string"}),
    }),
});

export const finishSchema = z.object({
    body: z.object({
        order_id: z.string({ message: "ID do pedido precisa ser uma string"}),
    }),
});

export const deleteSchema = z.object({
    query: z.object({
        order_id: z.string({ message: "ID do pedido precisa ser uma string"})
    }),
});
export const createClientOrderSchema = z.object({
  body: z.object({
    observation: z.string().max(1000).optional(),
    items: z.array(z.object({
      service_id: z.string().min(1),
      amount: z.coerce.number().int().positive().max(1000),
    })).min(1, "Adicione pelo menos um serviço ao pedido."),
  }),
});
