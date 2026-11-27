import { z } from 'zod'

export const createUserSchema = z.object({
    body: z.object({
        name: z.string({
            message: "O nome precisa ser um texto"
        }).min(3, {message: "O nome precisa ter no minimo 3 letras"}),
        email: z.email({
            message: "Precisa ser um email valido"
        }),
        password: z.string().min(8, {message: "A senha deve ter no mínimo 8 caracteres"})
    })
})

export const authUserSchema = z.object({
    body: z.object({
        email: z.email({message: "Precisa ser um email valido"}),
        password: z.string({message: "A senha é obrigatório"})
    })
})

export const manageUserSchema = z.object({
  body: z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(8),
    role: z.enum(["ADMIN", "STAFF", "CLIENT"]),
  }),
});

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(3).optional(),
    email: z.email().optional(),
    currentPassword: z.string().optional(),
    newPassword: z.string().min(8).optional(),
  }).refine((data) => Object.keys(data).length > 0, { message: "Informe pelo menos um campo para atualizar." }),
});

export const updateUserRoleSchema = z.object({
  body: z.object({
    userId: z.uuid(),
    role: z.enum(["ADMIN", "STAFF", "CLIENT"]),
  }),
});

export const updateManagedUserSchema = z.object({
  body: z.object({
    userId: z.uuid(),
    name: z.string().min(3).optional(),
    email: z.email().optional(),
    role: z.enum(["ADMIN", "STAFF", "CLIENT"]).optional(),
  }).refine((data) => Boolean(data.name || data.email || data.role), { message: "Informe pelo menos um campo para atualizar." }),
});
