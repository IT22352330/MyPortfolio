"use client";

import { useEffect, useState } from "react";
import { ArrowUpCircle } from "lucide-react";

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const homeHeight = document.getElementById("home")?.offsetHeight || 0;
      setIsVisible(window.scrollY > homeHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10 text-white p-3 rounded-full shadow-lg hover:bg-gray-600 transition-all duration-300  animate-pulse"
        >
          <ArrowUpCircle size={22} color="#000000"/>
        </button>
      )}
    </>
  );
}
