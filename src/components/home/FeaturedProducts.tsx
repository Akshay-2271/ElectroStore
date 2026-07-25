import ProductCard, {
  Product,
} from "@/components/product/ProductCard";

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Smartphone",
    price: 1199,
    image: "/images/products/phone-3.avif",
    description:
      "The iPhone 16 Pro features the latest A18 Pro chip, an advanced camera system, and a premium titanium design for exceptional performance.",
  },
  {
    id: 2,
    name: "MacBook Pro M4",
    category: "Laptop",
    price: 1999,
    image: "/images/products/laptop-3.avif",
    description:
      "Powered by Apple's M4 chip, the MacBook Pro delivers outstanding performance for developers, designers, and creators.",
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    category: "Headphones",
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

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold">
          Featured Products
        </h2>

        <p className="mt-3 text-gray-600">
          Discover our best-selling electronics.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}