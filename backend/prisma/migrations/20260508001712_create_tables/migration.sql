/*
  Warnings:

  - You are about to drop the column `desabled` on the `Payments` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Payments" DROP COLUMN "desabled",
ADD COLUMN     "disabled" BOOLEAN NOT NULL DEFAULT false;
