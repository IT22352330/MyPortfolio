import { FileText } from "lucide-react";
import Call from "../../assets/images/Call.png";
import Image from "next/image";
import { content } from "@/public/content";
import { useState, useEffect } from "react";

export default function Contact() {
  const contactLinks = content.contact.links;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="flex justify-center items-center z-10">
      <div
        className={`relative w-60 h-60 sm:w-48 sm:h-48 md:w-80 md:h-80 lg:w-150 lg:h-150 rounded-full overflow-hidden shadow-lg bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10 transition-all duration-1000 ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        <div className="md:mt-12 md:mb-8 flex justify-center items-center"></div>

        <div
          className={`mt-6 sm:mt-8 md:mt-12 mb-4 sm:mb-6 md:mb-8 md:flex justify-center items-center hidden transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <div className="relative w-8 h-8 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 animate-float">
            <Image
              src={Call}
              alt="Contact icon"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        <h1
          className={`text-sm sm:text-sm md:text-2xl lg:text-3xl font-bold text-[#1F2937] mb-3 sm:mb-6 md:mb-8 mx-6 sm:mx-8 md:mx-10 lg:mx-15 mt-6 text-center md:text-start transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          {content.contact.title}
        </h1>

        <div className="flex flex-col items-center px-6 sm:px-10 md:px-12 lg:px-20">
          <div className="space-y-2 sm:space-y-1 md:space-y-4 w-full ml-5 md:ml-25">
            {contactLinks.map((link, index) => {
              const IconComponent = link.icon;
              const Icon = IconComponent as React.ElementType | undefined;

              return (
                <div
                  key={index}
                  className={`flex items-start gap-2 sm:gap-3 text-[#1F2937] transition-all duration-500 hover:translate-x-2 ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-8"
                  }`}
                  style={{ transitionDelay: `${700 + index * 100}ms` }}
                >
                  {link.customIcon ? (
                    <div
                      className={`w-3 h-3 sm:w-3 sm:h-3 md:w-5 md:h-5 flex-shrink-0 transition-transform duration-300 hover:scale-110 ${
                        link.iconClassName ||
                        "bg-gray-800 rounded flex items-center justify-center text-white text-xs font-bold"
                      }`}
                    >
                      {link.customIcon}
                    </div>
                  ) : Icon ? (
                    <Icon className="w-4 h-4 sm:w-3 sm:h-3 md:w-6 md:h-6 flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:rotate-12" />
                  ) : null}

                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-[10px] sm:text-sm md:text-md flex-1 min-w-0">
                    <span className="font-semibold whitespace-nowrap">
                      {link.label}:
                    </span>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className={`hover:underline break-all transition-colors duration-300 ${"text-[#6B7280] hover:text-[#1F2937]"}`}
                      >
                        {link.value}
                      </a>
                    ) : (
                      <span className={"text-[#6B7280]"}>{link.value}</span>
                    )}
                  </div>
                </div>
              );
            })}

            {content.contact.cv && (
              <div
                className={`flex flex-row items-start ml-1 sm:items-center gap-1 pt-2 transition-all duration-500 ${
                  isVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-8"
                }`}
                style={{
                  transitionDelay: `${700 + contactLinks.length * 100}ms`,
                }}
              >
                <FileText className="w-4 h-4 sm:w-3 sm:h-3 md:h-5 md:w-5 md:mr-2  text-gray-700 transition-transform duration-300 hover:scale-110 hover:rotate-12" />

                <div className="flex flex-wrap items-center gap-2 text-[9px] md:text-xs">
                  <span className="text-gray-500">
                    {content.contact.cv.text}
                  </span>
                  <a
                    href={content.contact.cv.link}
                    download="Malith_Gihan_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1F2937] underline font-semibold transition-colors duration-300 hover:text-[#3B82F6]"
                  >
                    {content.contact.cv.linkText}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
