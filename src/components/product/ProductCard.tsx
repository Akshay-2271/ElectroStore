"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/hooks/useCart";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56 w-full bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-4"
            />
      </div>

      <div className="space-y-3 p-5">
        <p className="text-sm text-blue-600">
          {product.category}
        </p>

        <h3 className="text-xl font-semibold">
          {product.name}
        </h3>

        <p className="text-2xl font-bold text-blue-600">
          ${product.price}
        </p>

        <div className="flex gap-5">
          <Link
            href={`/products/${product.id}`}
            className="inline-block rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
          >
            View Details
          </Link>

          <button
              onClick={() => addToCart(product)}
              className="rounded-lg border border-blue-600 px-5 py-2 font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}