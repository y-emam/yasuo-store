"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import ProductCard from "@/components/ProductCard";
import React, { useEffect, useState } from "react";
import getAllProducts from "@/services/products/getAllProducts";
import { useSession } from "next-auth/react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  console.log(session);

  useEffect(() => {
    const updateProducts = async () => {
      try {
        const res = await getAllProducts();

        setProducts(res.data);

        setLoading(false);
      } catch (error) {
        console.log("Failed to fetch products");
      }
    };

    updateProducts();
  }, []);

  return (
    <section className="w-full text-white">
      <h1 className="text-5xl text-center font-bold">Products</h1>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <ul className="w-full text-white mt-10 p-0 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 justify-items-center">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </section>
  );
};

export default Products;
