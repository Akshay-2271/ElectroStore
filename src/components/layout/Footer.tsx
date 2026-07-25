import Link from "next/link";

export default function Footer() {
  return (
    <footer
        id="contact"
        className="mt-16 bg-gray-900 text-white scroll-mt-16"
      >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold text-blue-400">
            ElectroStore
          </h2>

          <p className="mt-4 text-gray-300">
            Your trusted destination for premium electronics,
            accessories, and the latest gadgets.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-blue-400">
                Home
              </Link>
            </li>

            <li>
              <Link href="/products" className="hover:text-blue-400">
                Products
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-blue-400">
                About
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-blue-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Contact
          </h3>

          <p>Email: support@electrostore.com</p>
          <p>Phone: +91 9155579756</p>
          <p>Open: Mon - Sat</p>
        </div>
      </div>

      <div className="border-t border-gray-700 py-5 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} ElectroStore. All rights reserved.
      </div>
    </footer>
  );
}