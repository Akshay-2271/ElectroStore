import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-slate-100 to-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 py-20 md:flex-row">
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Welcome to ElectroStore
          </p>

          <h1 className="mb-6 text-5xl font-extrabold leading-tight text-gray-900">
            Premium Electronics
            <span className="block text-blue-600">
              At Amazing Prices
            </span>
          </h1>

          <p className="mb-8 text-lg leading-8 text-gray-600">
            Explore smartphones, laptops, smartwatches,
            headphones, gaming accessories, and much more.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Shop Now
            </Link>

            <Link
              href="/about"
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-white"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative h-80 w-full max-w-md overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/hero/laptop-1.avif"
              alt="ElectroStore Hero"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 400px"
            />
        </div>
      </div>
    </section>
  );
}