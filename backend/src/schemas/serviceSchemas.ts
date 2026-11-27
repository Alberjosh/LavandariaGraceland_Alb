import { z } from "zod"

export const createServiceSchema = z.object({
    body: z.object({
        name: z.string().min(1, { message: "O nome do servico e obrigatorio"}),
        price: z.string().min(1, {message: "O valor do servico e obrigatorio"}).regex(/^\d+$/),
        description: z.string().min(1, {message: "A descricao do produto e obrigatorio"}),
    })
})

export const listServiceSchema = z.object({
    query: z.object({
       disable: z.string().optional(),
    }),
})
export const updateServiceSchema = z.object({
  body: z.object({
    service_id: z.uuid(),
    name: z.string().min(2).optional(),
    description: z.string().min(1).optional(),
    price: z.string().regex(/^\d+$/).optional(),
  }).refine((data) => Boolean(data.name || data.description || data.price), { message: "Informe pelo menos um campo para atualizar." }),
});
