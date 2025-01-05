/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import getProductById from "@/services/products/getProductById";
import getProductImagesById from "../../../services/products/getProductImagesById";
import ImageSlider from "@/components/ImageSlider";
import { addCartItem } from "@/services/cart/cart.js";

const Product = ({ params }) => {
  const [product, setProduct] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [displayImage, setDisplayImage] = useState("");
  const [productImages, setProductImages] = useState([]);
  const { data: session } = useSession();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const updateData = async () => {
      const res = await getProductById(params.id);

      if (res) {
        setProduct(res.data);
        setTotalPrice(res.data.price);

        // add cover image to product image
        setProductImages([{ imageUrl: res.data.coverImage }]);
        setDisplayImage(res.data.coverImage);

        const res2 = await getProductImagesById(params.id);
        if (res2) {
          setProductImages([{ imageUrl: res.data.coverImage }, ...res2.data]);
        }

        setLoading(false);
      } else {
        setLoading(false);
      }
    };

    updateData();
  }, []);

  const handlerUpdateQunatity = (increment) => {
    let temp = selectedQuantity;
    if (increment) {
      if (selectedQuantity > 1) {
        setSelectedQuantity((oldQuantity) => oldQuantity - 1);
        temp = selectedQuantity - 1
      }
    } else {
      if (selectedQuantity < product.quantity) {
        setSelectedQuantity((oldQuantity) => oldQuantity + 1);
        temp = selectedQuantity + 1
      }
    }

    setTotalPrice((product.price * temp).toFixed(2));
  }

  const handleImageClick = (imageUrl) => {
    setDisplayImage(imageUrl);
  }

  const handleAddToCart = async () => {
    setIsAdding(true);


    // add product to cart
    const cartItem = {
      productId: product.id,
      quantity: selectedQuantity,
      customerId: session.id,
    };

    // add to cart
    const res = await addCartItem(cartItem);

    if (res) {
      location.reload();
    }

    setIsAdding(false);
  }

  const handleRemoveFromCart = async () => {
    const cartItem = {
      productId: product.id,
      quantity: selectedQuantity,
      customerId: session.id,
    };

    // add to cart
    await addCartItem(cartItem);
  }

  return (
    <section className="w-full text-white">
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="w-full flex flex-row justify-around flex-wrap my-10">
          <div className="flex flex-col justify-center items-center w-full max-w-80 mb-10">
            <Image
              width={320}
              height={320}
              src={`/assets/products/${displayImage}`}
              alt={product.name}
              className="mb-10"
            />
            <div className="flex flex-row justify-between items-center w-full">
              <ImageSlider images={productImages} handleImageClick={handleImageClick} />
            </div>
          </div>
          <div className="min-h-96 h-96 min-w-80 p-3" style={{ width: "32rem" }}>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <p className="h-20">{product.description}</p>
            <div className="flex flex-row justify-between items-center mb-5">
              <label
                className="block text-gray-300 text-lg mb-2"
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
            </div>
            <div className="flex flex-row justify-between items-center">
              <label
                className="block text-gray-300 text-lg  mb-2"
                htmlFor="quantity"
              >
                Price
              </label>
              <p className="text-white font-bold text-xl">${product.price}</p>
            </div>
            <hr className="border-t-2 border-white my-4" />
            <div className="flex flex-row justify-between items-center">
              <label
                className="block text-gray-300 text-lg mb-2"
                htmlFor="quantity"
              >
                Total Price
              </label>
              <p className="text-white font-bold text-xl">${totalPrice}</p>
            </div>
            <button
              className="w-full bg-white text-black p-2 mt-8 font-bold disabled:bg-gray-200 disabled:cursor-not-allowed"
              id="addToCart"
              disabled={isAdding}
              onClick={() => {
                if (session) {
                  handleAddToCart();
                } else {
                  router.push("/signin");
                }
              }}
            >
              {isAdding ? "Adding to Cart..." : "Add to Cart"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Product;
