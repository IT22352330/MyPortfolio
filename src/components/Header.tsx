"use client";

import { useEffect, useState } from "react";
import {
  X,
  Sparkles,
  CircleArrowLeft,
  Home,
  User,
  Briefcase,
} from "lucide-react";

const content = {
  links: [
    { href: "#home", label: "Home", icon: Home },
    { href: "#about", label: "About", icon: User },
    { href: "#projects", label: "Projects", icon: Briefcase },
  ],
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  return (
    <>
      <header
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-5 md:top-10 z-[60]
          w-[18%] md:w-auto
          border border-white/20 rounded-full
          py-6 md:p-1 md:pr-6
          transform transition-all duration-700 ease-in-out
          backdrop-blur-md bg-white/10
          shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
          before:absolute before:inset-0 before:rounded-full md:before:rounded-full
          before:bg-gradient-to-br before:from-white/30 before:to-white/5
          before:border before:border-white/20 before:-z-10
          ${
            isOpen
              ? "right-5 md:right-10 translate-x-0 opacity-100 scale-100"
              : "-right-full opacity-0 scale-95 pointer-events-none"
          }
          ${mounted ? "animate-slideInFromRight" : ""}
        `}
      >
        <nav className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row md:justify-center md:items-center md:space-x-6 space-y-5 md:space-y-0">
          {content.links.map((link, index) => {
            const IconComponent = link.icon;
            const isActive = activeSection === link.href;
            return (
              <div
                key={link.href}
                className="relative group md:px-4 md:py-2 md:rounded-full overflow-hidden"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`hidden md:block absolute inset-0 bg-black rounded-full transition-all duration-300 ${
                    isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />

                <div
                  className={`hidden md:block absolute inset-0 bg-black/30 rounded-full transition-transform duration-300 ease-out origin-center ${
                    isActive
                      ? "scale-0"
                      : "scale-0 group-hover:scale-100"
                  }`}
                />

                <a
                  href={link.href}
                  className={`flex items-center justify-center md:justify-start
                    font-semibold 
                    transition-colors duration-300
                    relative z-10
                    ${mounted ? "animate-fadeInUp" : "opacity-0"}
                    ${
                      isActive
                        ? "text-white"
                        : "text-[#1F2937] group-hover:text-white"
                    }
                  `}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {IconComponent && (
                    <span className={`mr-0 md:mr-2 transition-colors duration-300 ${
                      isActive ? "text-white" : "group-hover:text-white"
                    }`}>
                      <IconComponent size={20} />
                    </span>
                  )}

                  <span className="hidden md:block">{link.label}</span>
                </a>

                <div
                  className={`md:hidden absolute -bottom-10 left-1/2 -translate-x-1/2 
                    px-3 py-1.5 rounded-lg
                    bg-white/90 backdrop-blur-sm
                    text-xs font-semibold text-[#1F2937]
                    shadow-lg border border-white/50
                    transition-all duration-300
                    whitespace-nowrap
                    ${
                      hoveredIndex === index
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 pointer-events-none"
                    }
                  `}
                >
                  {link.label}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/90 rotate-45 border-l border-t border-white/50" />
                </div>
              </div>
            );
          })}

          <div className="relative group flex justify-center md:justify-start">
            <button className="flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full blur-xl bg-yellow-400/0 group-hover:bg-yellow-400/40 transition-all duration-500 scale-100 group-hover:scale-150" />
              <Sparkles
                size={20}
                className="transition-all duration-500 group-hover:rotate-180 group-hover:scale-110 relative z-10"
              />
              <span className="absolute top-0 right-0 w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
              <span className="absolute bottom-0 left-0 w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping animation-delay-150" />
            </button>
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs font-semibold bg-gradient-to-r from-yellow-100 to-cyan-100 backdrop-blur-sm text-[#1F2937] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg border border-white/50">
              ✨ More details
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-yellow-100 to-cyan-100 rotate-45 border-l border-t border-white/50" />
            </span>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center group relative"
          >
            <div className="absolute inset-0 rounded-full blur-xl bg-red-400/0 group-hover:bg-red-400/40 transition-all duration-500 scale-100 group-hover:scale-150" />
            <X
              size={20}
              className="transition-all duration-500 group-hover:scale-125 group-hover:rotate-90 relative z-10"
            />
          </button>
        </nav>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 z-[40] md:hidden bg-black/10 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsOpen(false)}
        />
      )}

      {!isOpen && (
        <div className="fixed top-5 right-5 md:top-10 md:right-10 z-[60] animate-slideInFromRight">
          <button
            onClick={() => setIsOpen(true)}
            className="flex justify-center p-3 items-center backdrop-blur-lg bg-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/20 rounded-full transition-all duration-500 hover:scale-110 animate-pulse hover:animate-none group"
          >
            <CircleArrowLeft
              size={22}
              className="transition-all duration-500 group-hover:scale-110 group-hover:-translate-x-1 relative z-10"
            />
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-slideInFromRight {
          animation: slideInFromRight 0.7s ease-out forwards;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animation-delay-150 {
          animation-delay: 150ms;
        }
      `}</style>
    </>
  );
}