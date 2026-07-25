"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();

  const router = useRouter();
  const pathname = usePathname();

  // Public routes
  const publicRoutes = ["/login"];

  useEffect(() => {
    if (publicRoutes.includes(pathname)) {
      return;
    }

    if (!isAuthenticated) {
      localStorage.setItem(
        "redirectAfterLogin",
        pathname
      );

      router.replace("/login");
    }
  }, [isAuthenticated, pathname, router]);

  // Don't render protected pages until authentication is checked
  if (
    !isAuthenticated &&
    !publicRoutes.includes(pathname)
  ) {
    return null;
  }

  return <>{children}</>;
}