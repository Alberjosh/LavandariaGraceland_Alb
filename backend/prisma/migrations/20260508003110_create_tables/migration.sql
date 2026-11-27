/*
  Warnings:

  - You are about to drop the column `price` on the `Payments` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Payments" DROP COLUMN "price",
ALTER COLUMN "status" DROP NOT NULL;
