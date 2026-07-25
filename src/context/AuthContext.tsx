"use client";
import { useRouter } from "next/navigation";
import { useRef } from "react";

import {
  createContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  continueAsGuest: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(
  null
);

interface AuthProviderProps {
  children: ReactNode;
}

const AUTH_STORAGE_KEY = "electrostore-auth";

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  const router = useRouter();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const storedAuth = localStorage.getItem(
      AUTH_STORAGE_KEY
    );

    if (storedAuth) {
      const auth = JSON.parse(storedAuth);

      setUser(auth.user);
      setIsGuest(auth.isGuest);
    }
  }, []);

  const login = (
  email: string,
  password: string
): boolean => {
  const demoUsers = [
    {
      email: "admin@example.com",
      password: "admin123",
      name: "Admin",
    },
    {
      email: "linkinakshay003@gmail.com",
      password: "akshay123",
      name: "Akshay",
    },
    {
      email: "harsh@gmail.com",
      password: "harsh123",
      name: "Harsh Rathour",
    },
  ];

  const matchedUser = demoUsers.find(
    (user) =>
      user.email === email &&
      user.password === password
  );

  if (!matchedUser) {
    return false;
  }

  const loggedInUser: User = {
    name: matchedUser.name,
    email: matchedUser.email,
  };

  setUser(loggedInUser);
  setIsGuest(false);

  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({
      user: loggedInUser,
      isGuest: false,
    })
  );

  return true;
};

  const continueAsGuest = () => {
    const guestUser: User = {
      name: "Guest",
      email: "",
    };

    setUser(guestUser);
    setIsGuest(true);

    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        user: guestUser,
        isGuest: true,
      })
    );
  };

  const logout = () => {
  setUser(null);
  setIsGuest(false);

  localStorage.removeItem(AUTH_STORAGE_KEY);

  router.replace("/login");
};

const resetInactivityTimer = () => {
  if (timerRef.current) {
    clearTimeout(timerRef.current);
  }

  timerRef.current = setTimeout(() => {
    if (user) {
      alert("Your session has expired due to inactivity.");

      setUser(null);
      setIsGuest(false);

      localStorage.removeItem(AUTH_STORAGE_KEY);

      router.replace("/login");
    }
  }, 5 * 60 * 1000);
};

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isGuest,
        login,
        logout,
        continueAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}