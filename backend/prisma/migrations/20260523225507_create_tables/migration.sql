/*
  Warnings:

  - Made the column `name` on table `OrderServices` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "OrderServices" ALTER COLUMN "name" SET NOT NULL;
