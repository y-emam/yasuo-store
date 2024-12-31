/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import getProductById from "@/services/products/getProductById";
import getProductImagesById from "../../../services/products/getProductImagesById";

const Product = ({ params }) => {
  const [product, setProduct] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [productImage, setProductImage] = useState([]);
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    const updateData = async () => {
      const res = await getProductById(params.id);

      if (res) {
        setProduct(res.data);
        setTotalPrice(res.data.price);

        const productImages = await getProductImagesById(params.id);
        if (productImages) {
          setProductImage(productImages.data);
        }

        setLoading(false);
      } else {
        setLoading(false);
      }
    };

    updateData();
  }, []);

  const handlerUpdateQunatity = (increment) => {
    let temp = 0
    if (increment) {
      if (selectedQuantity > 1) {
        setSelectedQuantity((oldQuantity) => oldQuantity - 1);
        temp = selectedQuantity - 1
      }
    } else {
      setSelectedQuantity((oldQuantity) => oldQuantity + 1);
      temp = selectedQuantity + 1
    }

    setTotalPrice((product.price * temp).toFixed(2));
  }

  return (
    <section className="w-full text-white">
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="w-full flex flex-row justify-around flex-wrap">
          <Image
            width={320}
            height={320}
            src={`/assets/products/${product.cover_image}`}
            alt={product.cover_image.split(".")[0]}
            className="mb-10"
          />
          <div className="min-h-96 h-72 w-full max-w-80 border-white border-2 p-3">
            <h1 className="text-2xl mb-4">{product.name}</h1>
            <p className="h-20">{product.description}</p>
            <div className="flex flex-row justify-between items-center mb-5">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="quantity"
              >
                Quantity
              </label>
              <div className="flex flex-row justify-between items-center w-auto min-w-28">
                <button className="bg-white w-8 h-8 text-black rounded-sm font-bold" onClick={() => handlerUpdateQunatity(true)}
                >-</button>
                <p>{selectedQuantity}</p>
                <button
                  className="bg-white w-8 h-8 text-black rounded-sm font-bold"
                  onClick={() => handlerUpdateQunatity(false)}>+</button>
              </div>
              {/* <input
                className="w-1/2 h-5 border-white bg-black border-2 p-1 text-center outline-none"
                type="number"
                value={selectedQuantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setTotalPrice(product.price * e.target.value);
                }}
              /> */}
            </div>
            <div className="flex flex-row justify-between items-center">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="quantity"
              >
                Price
              </label>
              <p>${product.price}</p>
            </div>
            <hr className="border-t-2 border-white my-4" />
            <div className="flex flex-row justify-between items-center">
              <label
                className="block text-white text-sm font-bold mb-2"
                htmlFor="quantity"
              >
                Total Price
              </label>
              <p>${totalPrice}</p>
            </div>
            <button
              className="w-full bg-white text-black p-2 mt-8 font-bold"
              onClick={() => {
                if (session) {
                  // router.push(
                  //   `/payment?productId=${product.id
                  //   }&quantity=${quantity}&amount=${product.price * quantity}`
                  // );
                } else {
                  router.push("/signin");
                }
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Product;
