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
import { useState } from "react";

export default function Home() {
  const [activeComponent, setActiveComponent] = useState("profile");

  const glassStyle = "bg-white/10 border-white/30 shadow-lg";

  return (
    <section
      id="home"
      className="max-w-full md:h-screen mx-10 p-4 flex md:flex-row flex-col justify-center md:pt-20"
    >
      <div className=" flex flex-col items-start w-full md:w-1/2 z-10 mt-10">
        <div className="flex md:flex-row flex-col">
          <h2 className="md:text-8xl text-6xl font-bold text-[#1F2937] mr-4">
            {content.home.title1}
          </h2>
          <h2 className="md:text-8xl text-6xl font-bold bg-gradient-to-l from-cyan-400 to-[#6B7280] bg-clip-text text-transparent">
            {content.home.title2}
          </h2>
        </div>
        <p className="text-[#1F2937] md:text-3xl text-2xl font-bold mt-4 ">
          {content.home.subRole.map((role, i) => (
            <span key={i} className="block">
              {role}
            </span>
          ))}
        </p>
        <p className="text-[#6B7280] text-lg font-bold mt-1 mb-4 z-10">
          {content.home.description}
        </p>

        <div className="flex flex-col">
          <button className="bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10 backdrop-blur-md shadow-lg md:text-lg text-sm font-semibold md:px-8 md:py-2 px-4 py-1 rounded-full mt-4">
            <span className="bg-gradient-to-l from-cyan-400 to-black bg-clip-text text-transparent">
              {content.home.button1}
            </span>
          </button>
          <button className="bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10 backdrop-blur-md shadow-lg md:text-lg text-sm font-semibold md:px-8 md:py-2 px-4 py-1 rounded-full mt-4">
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

      <div className="flex flex-row">
        <div className="flex flex-col justify-between items-center">
          {/* Top section */}
          <div className="flex flex-col items-center space-y-6">
            <button onClick={() => setActiveComponent("chatbot")}>
              <div>
                <div
                  className={`w-20 h-20 md:w-40 md:h-40 rounded-full ${glassStyle}`}
                >
                  <svg viewBox="0 0 300 300">
                    <defs>
                      <path
                        id="circlePath1"
                        d="M 150, 150 m -120, 0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0"
                      />
                    </defs>
                    <text fill="#1F2937" fontSize="30" fontWeight="bold">
                      <textPath href="#circlePath1" startOffset="70%">
                        Future Vision
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>

              <Image
                src={Plans}
                alt={`${Plans} icon`}
                width={70}
                height={70}
                priority
              />
            </button>
          </div>

          {/* Bottom section */}
          <div className="flex flex-col items-center mb-6">
            <button onClick={() => setActiveComponent("contact")}>
              <div>
                <div
                  className={`w-20 h-20 md:w-40 md:h-40 rounded-full ${glassStyle}`}
                >
                  <svg viewBox="0 0 300 300">
                    <defs>
                      <path
                        id="circlePath2"
                        d="M 150, 150 m -120, 0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0"
                      />
                    </defs>
                    <text fill="#1F2937" fontSize="25" fontWeight="bold">
                      <textPath href="#circlePath2" startOffset="50%">
                        Contact & Links
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>

              <Image
                src={Call}
                alt={`${Call} icon`}
                width={60}
                height={60}
                priority
              />
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="flex flex-col justify-center items-center ">
            {/* <button
          onClick={() => setActiveComponent("profile")}
        >
        </button> */}

            {activeComponent === "profile" && <Profile />}
            {activeComponent === "contact" && <Contact />}
            {activeComponent === "chatbot" && <ChatBot />}
          </div>

          <button onClick={() => setActiveComponent("chatbot")} >
            <Image
              src={Chatbot}
              alt={`${Chatbot} icon`}
              width={40}
              height={40}
              priority
            />
          </button>
        </div>
      </div>
    </section>
  );
}
