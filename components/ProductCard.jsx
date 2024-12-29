import Image from "next/image";
import Link from "next/link";
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <Link href={`/products/${product.id}`} className="flex flex-col border-2 border-gray-900 rounded-none">
      <Image
        width={320}
        height={320}
        priority={false}
        src={`/assets/products/${product.cover_image}`}
        alt={product.cover_image.split(".")[0]}
      />
      <p className="w-full text-left text-xs mt-1">
        <span>{product.name}</span>
        <br />
        <span>${product.price}</span>
      </p>
    </Link>
  );
};

export default ProductCard;
