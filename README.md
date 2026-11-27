
## Gestão de contas e perfis

O sistema utiliza três perfis de acesso:

- **ADMIN (Administrador):** gere utilizadores e perfis, serviços, pedidos, pagamentos e relatórios.
- **STAFF (Funcionário):** consulta serviços e gere pedidos e pagamentos. Não pode gerir contas nem alterar os serviços.
- **CLIENT (Cliente):** acede à sua área e pode atualizar os seus dados e palavra-passe. O registo público cria sempre contas CLIENT. A consulta e criação de pedidos pelo próprio cliente ainda não estão ativadas, porque o modelo atual de pedidos não associa cada pedido a uma conta de utilizador.

### Preparar a base de dados

Depois de configurar `DATABASE_URL` e `JWT_SECRET` no ambiente do backend, execute as migrações Prisma:

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

### Criar o primeiro administrador

Por segurança, o formulário público nunca permite escolher ADMIN ou STAFF. Para promover uma conta inicial, registe-a normalmente como cliente e execute no backend:

```bash
npm run admin:promote -- email-do-administrador@dominio.com
```

O comando só altera o perfil de uma conta já existente e deve ser executado por alguém com acesso ao ambiente e à base de dados.

### Gestão diária

Entre com uma conta ADMIN e abra **Dashboard > Utilizadores** para cadastrar contas com perfil Cliente, Funcionário ou Administrador e alterar o perfil de contas existentes. Cada utilizador pode editar o próprio nome, email e palavra-passe em **Configurações**. A alteração da palavra-passe exige a palavra-passe atual.


## Portal do cliente (pedidos próprios)

Foi adicionada a associação opcional entre pedidos e a conta do cliente (`OrderService.customer_id`). Para aplicar a alteração numa base de dados já existente, execute na pasta `backend`:

```bash
npx prisma migrate deploy
npx prisma generate
```

Os clientes autenticados podem consultar os serviços e criar/acompanhar pedidos nas rotas `/client/orders`. A API filtra os pedidos pelo utilizador autenticado; o cliente não envia nem escolhe o identificador do proprietário. A área do cliente fica em `/dashboard`, `/dashboard/services` e `/dashboard/meus-pedidos`.
