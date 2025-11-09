"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/"); // redirect to home
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-xl md:text-4xl font-bold mb-4 text-white">Oops! Page not found.</h1>
      <p className="text-sm md:text-md text-white">Redirecting you to the home page...</p>
    </div>
  );
}
