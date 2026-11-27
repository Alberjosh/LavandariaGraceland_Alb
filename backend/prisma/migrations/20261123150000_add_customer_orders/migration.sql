ALTER TABLE "OrderServices" ADD COLUMN "customer_id" TEXT;
ALTER TABLE "OrderServices" ADD CONSTRAINT "OrderServices_customer_id_fkey"
FOREIGN KEY ("customer_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
CREATE INDEX "OrderServices_customer_id_idx" ON "OrderServices"("customer_id");
