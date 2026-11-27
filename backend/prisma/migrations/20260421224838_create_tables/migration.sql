/*
  Warnings:

  - You are about to drop the column `methodPay` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `datePay` on the `Payments` table. All the data in the column will be lost.
  - You are about to drop the column `metodoPay` on the `Payments` table. All the data in the column will be lost.
  - Added the required column `methodPay` to the `Payments` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "OrderServices" DROP COLUMN "methodPay";

-- AlterTable
ALTER TABLE "Payments" DROP COLUMN "datePay",
DROP COLUMN "metodoPay",
ADD COLUMN     "methodPay" TEXT NOT NULL;
