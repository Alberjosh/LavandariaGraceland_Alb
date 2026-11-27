/*
  Warnings:

  - The values [Client] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `DateCreate` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `DateIn` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `DateOut` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `Descont` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `Observation` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `Status` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `Total` on the `OrderServices` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `OrderServices` table. All the data in the column will be lost.
  - Added the required column `methodPay` to the `OrderServices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total` to the `OrderServices` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('STAFF', 'CLIENT', 'ADMIN');
ALTER TABLE "public"."users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'STAFF';
COMMIT;

-- AlterTable
ALTER TABLE "OrderServices" DROP COLUMN "DateCreate",
DROP COLUMN "DateIn",
DROP COLUMN "DateOut",
DROP COLUMN "Descont",
DROP COLUMN "Observation",
DROP COLUMN "Status",
DROP COLUMN "Total",
DROP COLUMN "name",
ADD COLUMN     "dataEntrega" TIMESTAMP(3),
ADD COLUMN     "methodPay" TEXT NOT NULL,
ADD COLUMN     "observation" TEXT,
ADD COLUMN     "status" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "total" INTEGER NOT NULL,
ALTER COLUMN "createAt" DROP NOT NULL,
ALTER COLUMN "updateAt" DROP NOT NULL;
