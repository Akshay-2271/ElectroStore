"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { cart } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

const totalItems = cart.reduce(
  (total, item) => total + item.quantity,
  0
);

  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          ElectroStore
        </Link>

        { isAuthenticated &&
        <>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.name === "Contact" ? (
                  <a
                    href="#contact"
                    className="text-gray-700 transition-colors duration-200 hover:text-blue-600"
                  >
                    Contact
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className={`transition-colors duration-200 ${
                      pathname === link.href
                        ? "font-semibold text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">
                Hello, {user?.name}
              </span>

              <button
                onClick={logout}
                className="rounded-md border border-red-500 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
                ):(
                <Link
                  href="/login"
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Login
                </Link>
                )}        

            <Link
              href="/cart"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Cart ({totalItems})
            </Link>
          </div>
        </>
        }
      </nav>
    </header>
  );
}