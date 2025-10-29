"use client"

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Plans from "../../assets/images/Plans.png";
import { content } from "@/public/content";

export default function Vision() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [visibleItems, setVisibleItems] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = (entry.target as HTMLElement).dataset.index;
            if (typeof idx === "string") {
              setVisibleItems((prev) => Array.from(new Set([...prev, idx])));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = scrollRef.current?.querySelectorAll(".timeline-item");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
   <div className="flex justify-center items-center z-10">
      <div className="relative w-60 h-60 sm:w-48 sm:h-48 md:w-80 md:h-80 lg:w-150 lg:h-150 rounded-full overflow-hidden shadow-lg bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10">
        
        <div className="flex items-center justify-between px-6 sm:px-8 md:px-12 lg:px-16 pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-4 sm:pb-6">
           <h1 className="text-sm sm:text-sm md:text-2xl lg:text-3xl font-bold text-[#1F2937] mb-3 sm:mb-6 md:mb-8 mx-6 sm:mx-8 md:mx-10 lg:mx-15 mt-6 text-center md:text-start">
            {content.futureVision.title}
          </h1>
          <div className="relative w-8 h-8 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mr-5">
            <Image
              src={Plans}
              alt="Robotics Icon"
              fill
              className="object-contain animate-float"
              priority
            />
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="overflow-y-auto h-[calc(100%-100px)] sm:h-[calc(100%-120px)] md:h-[calc(100%-140px)] lg:h-[calc(100%-180px)] px-6 sm:px-8 md:px-10 lg:px-10 pb-40 custom-scrollbar"
        >
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            {content.futureVision.timeline.map((item, index) => (
              <div
                key={index}
                data-index={index}
                className={`timeline-item flex gap-3 sm:gap-4 md:gap-4 transition-all duration-700 ${
                  visibleItems.includes(String(index))
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Year */}
                <div className={`flex-shrink-0 w-12 sm:w-14 md:w-10 lg:w-15 text-right ${
                  index % 2 === 0 ? "order-1" : "order-2"
                }`}>
                  <span className="text-sm sm:text-sm md:text-base lg:text-base font-bold text-[#4B5563]">
                    {item.year}
                  </span>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "order-2" : "order-1"}`}>
                  <div
                    className={`p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105 ${
                      item.highlight
                        ? "bg-gradient-to-r from-cyan-400 text-white"
                        : "bg-gradient-to-r from-cyan-50 to-blue-50 text-[#4B5563]"
                    }`}
                  >
                    <p className="text-xs sm:text-sm md:text-md lg:text-md leading-relaxed">
                      {item.description.split(/\*\*(.*?)\*\*/).map((part, i) =>
                        i % 2 === 1 ? (
                          <strong key={i} className={item.highlight ? "text-white" : "text-[#1F2937]"}>
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.05);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 0, 0, 0.3);
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
