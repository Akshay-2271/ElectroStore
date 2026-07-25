import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const products = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Smartphone",
    price: 1199,
    image: "/images/products/phone-4.avif",
    description:
      "The iPhone 16 Pro features the latest A18 Pro chip, an advanced camera system, and a premium titanium design for exceptional performance.",
  },
  {
    id: 2,
    name: "MacBook Pro M4",
    category: "Laptop",
    price: 1999,
    image: "/images/products/laptop-2.avif",
    description:
      "Powered by Apple's M4 chip, the MacBook Pro delivers outstanding performance for developers, designers, and creators.",
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    category: "headphone",
    price: 399,
    image: "/images/products/headphone-1.avif",
    description:
      "Industry-leading noise cancellation with premium sound quality and up to 30 hours of battery life.",
  },
  {
    id: 4,
    name: "Apple Watch Series 10",
    category: "Smart Watch",
    price: 499,
    image: "/images/products/smw-2.avif",
    description:
      "Track your health, workouts, notifications, and stay connected with Apple's latest smartwatch.",
  },
];

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
    const {id} = await params;
  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-10 rounded-xl bg-white p-8 shadow-md md:grid-cols-2">
        <div className="flex items-center justify-center rounded-lg bg-gray-100 p-8">
          <Image
            src={product.image}
            alt={product.name}
            width={500}
            height={500}
            className="rounded-lg object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-2 text-blue-600">
            {product.category}
          </p>

          <h1 className="mb-4 text-4xl font-bold">
            {product.name}
          </h1>

          <p className="mb-6 text-gray-600">
            {product.description}
          </p>

          <p className="mb-8 text-3xl font-bold text-blue-600">
            ${product.price}
          </p>

          <Link
            href="/products"
            className="w-fit rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Back to Products
          </Link>
        </div>
      </div>
    </main>
  );
}