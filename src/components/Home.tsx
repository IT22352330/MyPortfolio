"use client";

import { content } from "@/content";
import Image from "next/image";

import QRcode from "../assets/images/qrCode.webp";
import Chatbot from "../assets/images/chatbot.png";
import Plans from "../assets/images/Plans.png";
import Call from "../assets/images/Call.png";
import Profile from "./layouts/Profile";
import Contact from "./layouts/Contact";
import ChatBot from "./layouts/ChatBot";
import { useState, useEffect, useRef } from "react";

type ScrambleTextProps = {
  children: React.ReactNode;
  className?: string;
  scrambleSpeed?: number;
  revealDelay?: number;
  trigger?: boolean;
  scrambleChars?: string;
};

const ScrambleText = ({
  children,
  className = "",
  scrambleSpeed = 50,
  revealDelay = 100,
  trigger = true,
  scrambleChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*",
}: ScrambleTextProps) => {
  const [displayText, setDisplayText] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const originalText = typeof children === "string" ? children : "";

  const scrambleEffect = () => {
    if (isAnimating || !originalText) return;

    setIsAnimating(true);
    let iterations = 0;
    const maxIterations = originalText.length;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        originalText
          .split("")
          .map((char, index) => {
            if (index < iterations) {
              return originalText[index];
            }

            if (char === " ") {
              return " ";
            }

            return scrambleChars[
              Math.floor(Math.random() * scrambleChars.length)
            ];
          })
          .join("")
      );

      if (iterations >= maxIterations) {
        clearInterval(intervalRef.current!);
        setDisplayText(originalText);
        setIsAnimating(false);
      }

      iterations += 1 / 3;
    }, scrambleSpeed);
  };

  useEffect(() => {
    if (trigger && originalText) {
      setDisplayText(
        originalText
          .split("")
          .map((char) =>
            char === " "
              ? " "
              : scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
          )
          .join("")
      );

      timeoutRef.current = setTimeout(() => {
        scrambleEffect();
      }, revealDelay);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [trigger, originalText]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <span
      className={`${className} ${isAnimating ? "font-mono" : ""}`}
      style={{
        fontFamily: isAnimating ? "monospace" : "monospace",
        letterSpacing: isAnimating ? "0.02em" : "0.02em",
      }}
    >
      {displayText || originalText}
    </span>
  );
};

export default function Home() {
  const [activeComponent, setActiveComponent] = useState("profile");
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnimation(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const glassStyle = `
  bg-gradient-to-tr from-white/30 to-white/10
  backdrop-blur-sm
  border border-white/20
  shadow-lg
`;

  return (
    <section
      id="home"
      className="max-w-full md:h-screen p-4 flex md:flex-row flex-col justify-center md:pt-20"
    >
      <div className=" flex flex-col items-start w-full md:w-1/2 z-10 mt-10">
        <div
          className={`
      absolute 
      -left-30 -top-10 
      w-[400px] h-[400px] 
      md:-left-45 md:-top-20 
      md:w-[500px] md:h-[500px] 
      lg:w-[750px] lg:h-[750px] 
      rounded-full ${glassStyle}
      z-0 rotate-continuous-2
    `}
        >
          <svg viewBox="0 0 300 300">
            <defs>
              <path
                id="circlePath2"
                d="M 150, 150 m -120, 0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0"
              />
            </defs>
            <text
              fill="#1F2937"
              fontSize="5"
              fontWeight="bold"
              fontFamily="font-mono, monospace"
            >
              <textPath href="#circlePath2" startOffset="50%">
                {content.home.styleText}
              </textPath>
            </text>
          </svg>
        </div>

        <div className="flex md:flex-row flex-col z-10">
          <h2 className="md:text-8xl text-6xl font-bold text-[#1F2937] mr-4 Inherit">
            <ScrambleText
              trigger={startAnimation}
              scrambleSpeed={30}
              revealDelay={200}
            >
              {content.home.title1}
            </ScrambleText>
          </h2>
          <h2 className="md:text-8xl text-6xl font-bold bg-gradient-to-l from-cyan-400 to-[#6B7280] bg-clip-text text-transparent">
            <ScrambleText
              trigger={startAnimation}
              scrambleSpeed={30}
              revealDelay={1000}
            >
              {content.home.title2}
            </ScrambleText>
          </h2>
        </div>
        <p className="text-[#1F2937] md:text-3xl text-2xl font-bold mt-4 z-10">
          {content.home.subRole.map((role, i) => (
            <span key={i} className="block">
              <ScrambleText
                trigger={startAnimation}
                scrambleSpeed={40}
                revealDelay={1800 + i * 400}
              >
                {role}
              </ScrambleText>
            </span>
          ))}
        </p>
        <p className="text-[#6B7280] text-lg font-bold mt-1 mb-4 z-10">
          <ScrambleText
            trigger={startAnimation}
            scrambleSpeed={25}
            revealDelay={3200}
          >
            {content.home.description}
          </ScrambleText>
        </p>

        <div className="flex flex-col">
          <button className="bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10 backdrop-blur-md shadow-lg md:text-lg text-sm font-semibold md:px-8 md:py-2 px-4 py-1 rounded-full mt-4 hover:scale-105 transition-transform duration-1000">
            <span className="bg-gradient-to-l from-cyan-400 to-black bg-clip-text text-transparent">
              {content.home.button1}
            </span>
          </button>
          <button className="bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10 backdrop-blur-md shadow-lg md:text-lg text-sm font-semibold md:px-8 md:py-2 px-4 py-1 rounded-full mt-4 hover:scale-105 transition-transform duration-1000 ">
            <span className="bg-gradient-to-r from-cyan-400 to-black bg-clip-text text-transparent">
              {content.home.button2}
            </span>
          </button>
        </div>

        <div
          className={`md:absolute md:mt-0 mt-10 bottom-0 left-25 mb-10 mr-10 p-2 w-24 ${glassStyle} rounded-md flex flex-col items-center text-center`}
        >
          <Image
            src={QRcode}
            alt={`${QRcode} icon`}
            width={60}
            height={60}
            priority
          />
          <p className="text-[#1F2937] font-bold text-sm mt-2">Scan me</p>
          <p className="text-[#6B7280] font-bold text-[8px]">
            Use your phone to scan the QR code and download the CV
          </p>
        </div>
      </div>

      <div className="flex flex-row md:mt-20 mt-5 mr-20">
        <div className="flex flex-col justify-between items-center">
          <div className="flex flex-col items-center">
            <button
              onClick={() => setActiveComponent("chatbot")}
              className="relative"
            >
              <div
                className={`w-15 h-15 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-[#06B6D4]/30 via-[#06B6D4]/20 to-[#06B6D4]/5
    backdrop-blur-md shadow-lg border border-white/30 mt-10 hover:scale-105 transition-transform duration-1000 hover:rotate-3`}
              >
                <svg viewBox="0 0 300 300">
                  <defs>
                    <path
                      id="circlePath1"
                      d="M 150, 150 m -120, 0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0"
                    />
                  </defs>
                  <text
                    fill="#1F2937"
                    fontSize="30"
                    fontWeight="bold"
                    fontFamily="font-mono, monospace"
                  >
                    <textPath href="#circlePath1" startOffset="70%">
                      {content.home.floatingTex1}
                    </textPath>
                  </text>
                </svg>
              </div>

              <div
                className={`absolute w-16 h-16 md:w-40 md:h-40 rounded-full ${glassStyle} 
  top-6 left-3 md:top-10 md:left-0 flex items-center justify-center orbit`}
              >
                <div className="relative w-12 h-12 md:w-20 md:h-20 lg:w-24 lg:h-24">
                  <Image
                    src={Plans}
                    alt="Plans icon"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </button>
          </div>

          <div className="flex flex-col items-center mb-10">
            <button
              onClick={() => setActiveComponent("contact")}
              className="relative"
            >
              <div
                className={`w-20 h-20 md:w-25 md:h-25 rounded-full bg-gradient-to-tr from-[#06B6D4]/30 via-[#06B6D4]/20 to-[#06B6D4]/5 backdrop-blur-md shadow-lg border border-white/30 ml-5 hover:scale-105 transition-transform duration-1000 hover:-rotate-4 rotate-continuous`}
              >
                <svg viewBox="0 0 300 300">
                  <defs>
                    <path
                      id="circlePath2"
                      d="M 150, 150 m -120, 0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0"
                    />
                  </defs>
                  <text
                    fill="#1F2937"
                    fontSize="30"
                    fontWeight="bold"
                    fontFamily="font-mono, monospace"
                  >
                    <textPath href="#circlePath2" startOffset="50%">
                      {content.home.floatingTex2}
                    </textPath>
                  </text>
                </svg>
              </div>

              <div
                className={`absolute w-16 h-16 md:w-20 md:h-20 rounded-full ${glassStyle} top-0 left0 md:top-0 md:left-0 flex items-center justify-center`}
              >
                <div className="relative w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16">
                  <Image
                    src={Call}
                    alt={`${Call} icon`}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="flex flex-col justify-center items-center">
            <button onClick={() => setActiveComponent("profile")}>
              <div
                className={`
    absolute 
    -bottom-60 right-25
    w-60 h-60 
    sm:w-48 sm:h-48 
    md:top-20 md:right-30 md:w-80 md:h-80 
    lg:w-[600px] lg:h-[600px] 
    rounded-full overflow-hidden ${glassStyle} orbit-2
  `}
              />
            </button>

            {activeComponent === "profile" && <Profile />}
            {activeComponent === "contact" && <Contact />}
            {activeComponent === "chatbot" && <ChatBot />}
          </div>

          <div className="flex justify-end my-8 relative">
            <button
              onClick={() => setActiveComponent("chatbot")}
              className="relative group"
            >
              <div className="relative w-12 h-16 md:w-16 md:h-12 lg:w-20 lg:h-20 smooth-float hover-stop">
                <Image
                  src={Chatbot}
                  alt="Chatbot icon"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div
                className={`absolute md:-top-10 right-0 w-max ${glassStyle} 
    font-mono text-[#1F2937] text-xs md:text-sm font-semibold 
    px-3 py-1 rounded-lg shadow-lg 
    opacity-100 md:opacity-0 md:group-hover:opacity-100 
    translate-y-0 md:translate-y-2 md:group-hover:translate-y-0 
    transition-all duration-300 ease-in-out`}
              >
                {content.home.robotText}
              </div>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%,
          20%,
          50%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          25% {
            transform: translateY(-35px);
          }
          50% {
            transform: translateY(-10px);
          }
          75% {
            transform: translateY(-15px);
          }
        }
        @keyframes orbit {
          0% {
            transform: rotate(0deg) translateX(100px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(100px) rotate(-360deg);
          }
        }
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .rotate-continuous {
          animation: rotate 20s linear infinite;
        }
        .rotate-continuous-2 {
          animation: rotate 40s linear infinite;
        }
        .orbit {
          animation: orbit 30s linear infinite;
        }
        .orbit-2 {
          animation: orbit 60s linear infinite;
        }
        .smooth-float {
          animation: float 3s ease-in-out infinite;
        }
        .bounce-motion {
          animation: bounce 2s ease-in-out infinite;
        }
        .hover-stop:hover {
          animation: none;
        }
      `}</style>
    </section>
  );
}
