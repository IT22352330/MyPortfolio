"use client";

import Loader from "@/components/Loader";
import { ReactNode, useEffect, useState } from "react";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // Simulated delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? <Loader /> : <main>{children}</main>}
    </>
  );
}
