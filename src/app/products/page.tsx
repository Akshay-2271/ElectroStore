"use client";

import { useMemo, useState } from "react";
import ProductCard, {
  Product,
} from "@/components/product/ProductCard";

const products: Product[] = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Smartphone",
    price: 1199,
    image: "/images/products/phone-2.avif",
    description:
      "The iPhone 16 Pro features the latest A18 Pro chip.",
  },
  {
    id: 2,
    name: "MacBook Pro M4",
    category: "Laptop",
    price: 1999,
    image: "/images/products/laptop-2.avif",
    description:
      "Powerful laptop with Apple's latest M4 chip.",
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 399,
    image: "/images/products/headphone-1.avif",
    description:
      "Premium wireless noise-cancelling headphones.",
  },
  {
    id: 4,
    name: "Apple Watch Series 10",
    category: "Smart Watch",
    price: 499,
    image: "/images/products/smw-2.avif",
    description:
      "Advanced smartwatch with fitness tracking.",
  },
];

const categories = [
  "All",
  ...new Set(products.map((product) => product.category)),
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, sort]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Products
        </h1>

        <p className="mt-2 text-gray-600">
          Browse our electronics collection.
        </p>
      </div>

      <div className="mb-10 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border p-3 outline-none focus:border-blue-600"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border p-3"
        >
          {categories.map((item) => (
            <option key={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">Sort By</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">
          No products found.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </main>
  );
}