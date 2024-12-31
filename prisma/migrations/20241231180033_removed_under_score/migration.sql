/*
  Warnings:

  - You are about to drop the column `productsId` on the `cart` table. All the data in the column will be lost.
  - You are about to drop the column `image_url` on the `images` table. All the data in the column will be lost.
  - You are about to drop the column `product_id` on the `images` table. All the data in the column will be lost.
  - You are about to drop the column `cover_image` on the `products` table. All the data in the column will be lost.
  - Added the required column `productId` to the `cart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imageUrl` to the `images` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productId` to the `images` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "cart" DROP CONSTRAINT "cart_productsId_fkey";

-- DropForeignKey
ALTER TABLE "images" DROP CONSTRAINT "images_product_id_fkey";

-- AlterTable
ALTER TABLE "cart" DROP COLUMN "productsId",
ADD COLUMN     "productId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "images" DROP COLUMN "image_url",
DROP COLUMN "product_id",
ADD COLUMN     "imageUrl" TEXT NOT NULL,
ADD COLUMN     "productId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "products" DROP COLUMN "cover_image",
ADD COLUMN     "coverImage" TEXT;

-- AddForeignKey
ALTER TABLE "images" ADD CONSTRAINT "images_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cart" ADD CONSTRAINT "cart_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
