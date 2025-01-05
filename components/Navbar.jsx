/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getCartItems } from "../services/cart/cart";
import Image from "next/image";
import getProductById from "../services/products/getProductById";

const Navbar = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cartItems, setCartItems] = useState(null);
  const [isCartMenuOpen, setIsCartMenuOpen] = useState(false);

  useEffect(() => {
    if (session) {
      const updateCartItems = async () => {
        if (!session?.id) return;

        try {
          const customerId = session.id;

          const res = await getCartItems(customerId);

          if (res && res.data) {
            const cartItems = res.data;

            const temp = await Promise.all(
              cartItems.map(async (item) => {
                const product = await getProductById(item.productId);
                return { ...item, data: product.data };
              })
            );

            setCartItems(temp);
          }
        } catch (error) {
          console.log("Error fetching the cart items in" + error);
        }
      };

      updateCartItems();
    }
  }, [session?.id]);

  const switchOpen = () => {
    setIsSidebarOpen((value) => !value);
  };

  const handleCartMenuOpening = () => {
    setIsCartMenuOpen((value) => !value);
  };

  const handleCheckout = () => {

  }

  return (
    <nav className="navbar z-10 fixed top-0 left-0 bg-black text-white">
      <div className="w-full relative flex items-center justify-between p-4 mr-14">
        <Link href="/">
          <Logo size={"text-5xl"} />
        </Link>
        <div className="block lg:hidden z-20">
          <button
            onClick={switchOpen}
            className="text-white focus:outline-none"
          >
            <svg
              className="h-6 w-6 fixed top-11 right-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isSidebarOpen ? (
                <path
                  className="text-white bg-black"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.364 5.636l1.414 1.414L13.414 13l6.364 6.364-1.414 1.414L12 14.414 5.636 20.778 4.222 19.364 10.586 13 4.222 6.636l1.414-1.414L12 11.586l6.364-6.364z"
                />
              ) : (
                <path
                  className="text-white"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
        <ul
          className={`fixed z-10 top-0 left-0 w-full h-full bg-black text-white flex flex-col items-center justify-center transition-transform transform lg:static lg:flex lg:flex-row lg:items-center lg:justify-around lg:w-full lg:max-w-lg ${isSidebarOpen ? "translate-x-0" : "translate-x-full"
            } lg:translate-x-0`}
        >
          <li className="my-2 lg:my-0">
            <Link href="/" onClick={switchOpen}>
              Home
            </Link>
          </li>
          <li className="my-2 lg:my-0">
            <Link href="/products" onClick={switchOpen}>
              Products
            </Link>
          </li>
          <li className="my-2 lg:my-0">
            <Link href="/about" onClick={switchOpen}>
              About
            </Link>
          </li>
          <li className="my-2 lg:my-0">
            {session ? (
              <button className="white_btn" onClick={() => signOut()}>
                Sign Out
              </button>
            ) : (
              <button
                className="white_btn"
                onClick={() => {
                  router.push("/signin");
                  switchOpen();
                }}
              >
                Sign In
              </button>
            )}
          </li>
        </ul>
        <div
          className="z-10 fixed right-20 inline-block cursor-pointer"
          onClick={handleCartMenuOpening}
        >
          <i className="fa fa-shopping-bag text-2xl"></i>

          {cartItems && cartItems.length > 0 && (
            <span className="absolute -top-3 -right-3 bg-white text-black text-xs font-bold rounded-full px-2 py-1 transform translate-x-1 translate-y-1">
              {cartItems.length}
            </span>
          )}

          {isCartMenuOpen && (
            <div className="absolute top-12 -right-10 bg-black text-white w-80 p-4">
              <ul className="space-y-2">
                {cartItems && cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <li
                      key={item.productId}
                      className="flex items-center justify-between my-2"
                    >
                      <Image
                        src={`/assets/products/${item.data.coverImage}`}
                        alt={item.data.name}
                        width={64}
                        height={64}
                        className="w-12 h-16"
                      />
                      <div className="w-full px-4">
                        <p className="font-bold text-gray-200 text-left">{item.data.name}</p>
                        <div className="flex flex-row justify-between items-center">
                          <p className="text-left text-sm text-gray-300">x{item.quantity}</p>
                          <p className="text-right text-lg text-gray-200">${item.data.price}</p>
                        </div>
                      </div>
                    </li>
                  ))
                ) : (
                  <p>Your cart is empty</p>
                )}
              </ul>
              {cartItems && cartItems.length > 0 && (
                <div>
                  <hr className="my-6" />
                  <p className="text-gray-300 text-xl text-right font-bold">
                    Total
                  </p>
                  <p className="text-white text-4xl text-right font-bold ">
                    $ {(cartItems.reduce(
                      (acc, item) => acc + item.quantity * item.data.price,
                      0
                    )).toFixed(2)}
                  </p>
                  <button className="w-full bg-white text-black p-2 font-bold"
                    onClick={handleCheckout}>Checkout</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
