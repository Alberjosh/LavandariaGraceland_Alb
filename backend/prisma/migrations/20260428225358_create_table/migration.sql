/*
  Warnings:

  - You are about to drop the column `orderservice_id` on the `users` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "users" DROP CONSTRAINT "users_orderservice_id_fkey";

-- AlterTable
ALTER TABLE "OrderServices" ADD COLUMN     "name" TEXT;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "orderservice_id";
