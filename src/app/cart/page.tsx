"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-4 text-4xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="mb-8 text-gray-600">
          Looks like you haven't added any products yet.
        </p>

        <Link
          href="/products"
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <h1 className="text-4xl font-bold">
          Shopping Cart
        </h1>

        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-lg">
            <span className="font-semibold">
              Total Items:
            </span>{" "}
            {totalItems}
          </p>

          <p className="mt-2 text-xl font-bold text-blue-600">
            Total: ${totalPrice.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center gap-6 rounded-xl bg-white p-6 shadow md:flex-row"
          >
            <div className="relative h-36 w-36 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="144px"
                className="rounded-lg object-contain"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-semibold">
                {item.name}
              </h2>

              <p className="mt-2 text-lg font-medium text-blue-600">
                ${item.price}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="flex h-10 w-10 items-center justify-center rounded-md border text-xl hover:bg-gray-100"
              >
                −
              </button>

              <span className="min-w-8 text-center text-lg font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="flex h-10 w-10 items-center justify-center rounded-md border text-xl hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="rounded-lg bg-red-500 px-5 py-2 font-medium text-white transition hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}