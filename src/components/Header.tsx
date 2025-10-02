"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import moreLogo from "../assets/icons/more.png";
import closeLogo from "../assets/icons/close.png";
import leftLogo from "../assets/icons/left.png";

import { content } from "@/public/content";

export default function Header() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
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

  return (
    <>
      <header
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-5 right-5 md:top-10 md:right-10
               w-[18%] md:w-auto z-50
               border border-white/20 rounded-full
               py-6 md:py-3 px-6 transform transition-all duration-700 ease-in-out
               backdrop-blur-md bg-white/10
               shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
               before:absolute before:inset-0 before:rounded-full md:before:rounded-full
               before:bg-gradient-to-br before:from-white/30 before:to-white/5
               before:border before:border-white/20 before:-z-10
               ${
                 isOpen
                   ? "translate-x-0 opacity-100 scale-100"
                   : "translate-x-full opacity-0 scale-95"
               }
  `}
      >
        <nav className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row md:justify-center md:space-x-10 space-y-4 md:space-y-0">
          {content.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-center text-[#1F2937] hover:text-[#1F2937]  hover:bg-[radial-gradient(ellipse,rgba(6,182,212,0.4)_0%,rgba(6,182,212,0)_80%)] font-semibold transition-all duration-300 hover:scale-105"
            >
              <div className="relative w-[15px] h-[17px] md:w-[15px] md:h-[12px] lg:w-[12px] lg:h-[12px] md:mr-3 mb-1 md:mb-0">
                <Image
                  src={link.icon}
                  alt={`${link.label} icon`}
                  fill
                  priority
                />
              </div>
              <span className=" md:block hidden">{link.label}</span>
            </a>
          ))}

          <div className="relative group">
            <a href="#" className="flex items-center">
              <Image
                src={moreLogo}
                alt="More icon"
                width={18}
                height={18}
                className="transform transition-all duration-500 group-hover:rotate-180 group-hover:scale-110 mt-0.5"
                priority
              />
            </a>
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold bg-yellow-100 backdrop-blur-sm text-[#1F2937] px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg">
              More details
            </span>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center group"
          >
            <Image
              src={closeLogo}
              alt="Close icon"
              width={18}
              height={18}
              className="transform transition-all duration-500 hover:scale-125 hover:rotate-90 mt-0.5 group-hover:drop-shadow-lg"
              priority
            />
          </button>
        </nav>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {!isOpen && (
        <div className="fixed top-5 right-5 md:top-10 md:right-10">
          <button
            onClick={() => setIsOpen(true)}
            className="flex justify-center z-50 p-3 items-center
                   backdrop-blur-lg bg-white/10
                   shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
                   border border-white/20 rounded-full
                   before:absolute before:inset-0 before:rounded-full
                   before:bg-gradient-to-br before:from-white/20 before:to-white/5
                   before:border before:border-white/20 before:-z-10
                   transform transition-all duration-500 hover:scale-110
                   animate-pulse hover:animate-none group"
          >
            <Image
              src={leftLogo}
              alt="Open icon"
              width={20}
              height={20}
              className="transform transition-all duration-500 group-hover:scale-115 group-hover:-translate-x-1"
              priority
            />
          </button>
        </div>
      )}
    </>
  );
}
