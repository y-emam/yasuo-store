/*
  Warnings:

  - A unique constraint covering the columns `[customerId,productId]` on the table `cart` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "cart_customerId_productId_key" ON "cart"("customerId", "productId");
