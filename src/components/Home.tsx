import { content } from "@/content";
import Image from "next/image";

import QRcode from "../assets/images/qrCode.webp";

export default function Home() {
  return (
    <section
      id="home"
      className="max-w-full h-screen md:mx-20 mx-10 p-4 flex md:flex-row flex-col justify-center"
    >
      <div className=" flex flex-col items-start w-full md:w-1/2">
        <div className="flex md:flex-row flex-col mt-35">
          <h2 className="md:text-8xl text-6xl font-bold text-[#1F2937] mr-4">
            {content.home.title1}
          </h2>
          <h2 className="md:text-8xl text-6xl font-bold text-[#6B7280]">
            {content.home.title2}
          </h2>
        </div>
        <p className="text-[#1F2937] md:text-3xl text-2xl font-bold mt-4">
          {content.home.subRole.map((role, i) => (
            <span key={i} className="block">
              {role}
            </span>
          ))}
        </p>
        <p className="text-[#6B7280] text-lg font-bold mt-1 mb-4">
          {content.home.description}
        </p>

        <div className="flex flex-col">
          <button className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white text-lg font-bold px-8 py-2 rounded-full mb-4 shadow-lg">
            {content.home.button1}
          </button>
          <button className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white text-lg font-bold px-8 py-2 rounded-full mb-4">
            {content.home.button2}
          </button>
        </div>

        <div className="absolute bottom-0 left-25 mb-10 mr-10 p-4 bg-white bg-opacity-70 backdrop-blur-md rounded-lg shadow-lg w-[140px] flex flex-col items-center text-center">
          <Image
            src={QRcode}
            alt={`${QRcode} icon`}
            width={80}
            height={80}
            priority
          />
          <p className="text-[#1F2937] font-bold text-lg mt-2">Scan me</p>
          <p className="text-[#6B7280] font-bold text-[12px]">
            Use your phone to scan the QR code and download the CV
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center items-start w-full md:w-1/2">
        <p className="text-gray-700 text-lg">{content.home.description}</p>
      </div>
    </section>
  );
}
