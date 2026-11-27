-- Novas contas criadas pelo registo público devem começar como CLIENT.
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'CLIENT';
