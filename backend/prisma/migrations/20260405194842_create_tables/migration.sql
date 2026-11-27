-- CreateEnum
CREATE TYPE "Role" AS ENUM ('STAFF', 'Client', 'ADMIN');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'STAFF',
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "banner" TEXT NOT NULL,
    "disable" BOOLEAN NOT NULL DEFAULT false,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderServices" (
    "id" TEXT NOT NULL,
    "DateIn" TIMESTAMP(3) NOT NULL,
    "DateOut" TIMESTAMP(3) NOT NULL,
    "Status" BOOLEAN NOT NULL DEFAULT false,
    "Total" DECIMAL(65,30) NOT NULL,
    "Observation" TEXT NOT NULL,
    "DateCreate" TIMESTAMP(3) NOT NULL,
    "Descont" INTEGER NOT NULL,
    "draft" BOOLEAN NOT NULL DEFAULT true,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "OrderServices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payments" (
    "id" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "datePay" TIMESTAMP(3) NOT NULL,
    "metodoPay" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "orderservice_id" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemOrderServices" (
    "id" TEXT NOT NULL,
    "quant" TEXT NOT NULL,
    "priceUni" INTEGER NOT NULL,
    "amount" INTEGER NOT NULL,
    "orderservice_id" TEXT NOT NULL,
    "service_id" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ItemOrderServices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "OrderServices" ADD CONSTRAINT "OrderServices_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payments" ADD CONSTRAINT "Payments_orderservice_id_fkey" FOREIGN KEY ("orderservice_id") REFERENCES "OrderServices"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemOrderServices" ADD CONSTRAINT "ItemOrderServices_orderservice_id_fkey" FOREIGN KEY ("orderservice_id") REFERENCES "OrderServices"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemOrderServices" ADD CONSTRAINT "ItemOrderServices_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;
