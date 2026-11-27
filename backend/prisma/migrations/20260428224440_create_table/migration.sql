/*
  Warnings:

  - You are about to drop the column `user_id` on the `OrderServices` table. All the data in the column will be lost.
  - Added the required column `orderservice_id` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "OrderServices" DROP CONSTRAINT "OrderServices_user_id_fkey";

-- AlterTable
ALTER TABLE "OrderServices" DROP COLUMN "user_id";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "orderservice_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_orderservice_id_fkey" FOREIGN KEY ("orderservice_id") REFERENCES "OrderServices"("id") ON DELETE CASCADE ON UPDATE CASCADE;
