"use client";

import { useEffect, useState } from "react";
import { content } from "@/public/content";
import { ScrambleText } from "@/hooks/scrambleText/ScrambleText";
import { useInView } from "@/hooks/InViewHook";
import Image from "next/image";

type ListItem = {
  title?: string;
  subTitle?: string;
};

export default function About() {
  const [, setTriggerAnimation] = useState(false);
  const { ref, inView } = useInView(0.3);

  useEffect(() => {
    setTriggerAnimation(true);
  }, []);

  const renderList = (items: ListItem[] = []) =>
    items.map((item, index) => (
      <div
        key={index}
        className="space-y-1 transform transition-all duration-500 hover:translate-x-2"
        style={{
          opacity: 0,
          animation: `fadeInUp 0.6s ease-out ${index * 0.1 + 0.3}s forwards`,
        }}
      >
        {item.title && (
          <p className="md:text-md text-sm font-bold text-[#1F2937] Inherit transition-colors duration-300 hover:text-cyan-600">
            {/* <ScrambleText trigger={inView} scrambleSpeed={30} revealDelay={200}>
              {item.title}
            </ScrambleText> */}
            {item.title}
          </p>
        )}
        {item.subTitle && (
          <p className="md:text-md text-sm font-medium text-[#6B7280] Inherit">
            {/* <ScrambleText trigger={inView} scrambleSpeed={30} revealDelay={200}>
              {item.subTitle}
            </ScrambleText> */}
            {item.subTitle}
          </p>
        )}
      </div>
    ));

  const about = content?.about;

  if (!about) return <section className="p-4">No content available</section>;

  return (
    <>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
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

        .animate-border {
          transform-origin: left;
          animation: slideIn 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }

        /* Logo hover effects */
        .logo-item {
          transition: all 0.3s ease;
        }

        .logo-item:hover {
          transform: scale(1.2) translateY(-4px);
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1));
        }

        /* Mobile adjustments */
        @media (max-width: 768px) {
          .animate-scroll {
            animation: scroll 15s linear infinite;
          }
        }

        /* Mobile-specific styles */
        @media (max-width: 768px) {
          .mobile-title-wrapper {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .mobile-content-wrapper {
            flex-direction: column;
            gap: 2.5rem;
          }

          .mobile-main-content {
            width: 100% !important;
            margin-top: 0;
          }

          .mobile-sidebar-content {
            width: 100%;
            margin-top: 0 !important;
          }

          .mobile-section-spacing {
            margin-top: 0 !important;
          }
        }

        /* Tablet adjustments */
        @media (min-width: 769px) and (max-width: 1024px) {
          .tablet-content-wrapper {
            gap: 1.5rem;
          }

          .tablet-main-content {
            width: 65% !important;
          }

          .tablet-sidebar-content {
            width: 35%;
          }
        }

        /* Smaller mobile devices */
        @media (max-width: 480px) {
          .small-mobile-spacing {
            padding: 1rem;
          }

          .small-mobile-title {
            font-size: 2rem !important;
            line-height: 2.25rem;
          }

          .small-mobile-section-title {
            font-size: 1.5rem !important;
            line-height: 2rem;
          }
        }
      `}</style>

      <section
        ref={ref}
        id="about"
        className="max-w-full md:h-screen md:mx-[20%] small-mobile-spacing flex flex-col justify-start md:space-y-10 space-y-6 md:my-5"
      >
        <div className="border-[#1F2937] border-[1px] animate-border z-1" />

        <div className="flex flex-row justify-between mobile-title-wrapper z-10 space-x-4 md:space-x-4 animate-fade-in">
          <div>
            <h2 className="md:text-5xl text-3xl small-mobile-title font-bold text-[#1F2937] Inherit ">
              <ScrambleText
                trigger={inView}
                scrambleSpeed={30}
                revealDelay={200}
              >
                {about.title1}
              </ScrambleText>
            </h2>
            <h2 className="md:text-5xl text-3xl small-mobile-title font-bold bg-gradient-to-l from-cyan-400 to-[#6B7280] bg-clip-text text-transparent ">
              <ScrambleText
                trigger={inView}
                scrambleSpeed={30}
                revealDelay={1000}
              >
                {about.title2}
              </ScrambleText>
            </h2>
          </div>

          <div className="md:w-[50%] w-full overflow-hidden items-center relative py-6">
            <div className="flex items-center animate-scroll">
              {[...about.logos, ...about.logos, ...about.logos].map(
                (logo, index) => (
                  <div
                    key={index}
                    className="mx-8 md:mx-10 flex-shrink-0 logo-item"
                  >
                    <div className="relative group">
                      <Image
                        src={logo.icon}
                        alt={logo.alt}
                        width={45}
                        height={45}
                        className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-row mobile-content-wrapper tablet-content-wrapper space-x-5 md:space-x-5">
          <div className="mobile-main-content tablet-main-content  md:space-y-10 space-y-8 ">
            <div
              className="flex flex-col md:space-y-5 space-y-3"
              style={{
                opacity: 0,
                animation: "fadeInUp 0.6s ease-out 0.2s forwards",
              }}
            >
              <h5 className="md:text-2xl text-xl small-mobile-section-title font-bold text-[#1F2937] Inherit transition-colors duration-300 hover:text-cyan-600">
                {/* <ScrambleText
                  trigger={inView}
                  scrambleSpeed={30}
                  revealDelay={200}
                >
                  {about.topic1}
                </ScrambleText> */}
                {about.topic1}
              </h5>
              <div className="md:text-md md:w-[700px] text-sm font-medium text-[#6B7280] Inherit leading-relaxed">
                {/* <ScrambleText
                  trigger={inView}
                  scrambleSpeed={30}
                  revealDelay={200}
                >
                  {about.bioDescription}
                </ScrambleText> */}

                {about?.bioDescription
                  ? about.bioDescription
                      .split("\n")
                      .map((line, index) => <p key={index}>{line}</p>)
                  : null}
              </div>
              <div
                className="border-[#1F2937] border-[1px] md:mt-6 mt-4"
                style={{
                  transformOrigin: "left",
                  animation: "slideIn 0.8s ease-out 0.4s forwards",
                  transform: "scaleX(0)",
                }}
              />
            </div>

            <div
              className="flex flex-col  md:space-y-5 space-y-3"
              style={{
                opacity: 0,
                animation: "fadeInUp 0.6s ease-out 0.4s forwards",
              }}
            >
              <h5 className="md:text-2xl text-xl small-mobile-section-title font-bold text-[#1F2937] Inherit transition-colors duration-300 hover:text-cyan-600">
                {/* <ScrambleText
                  trigger={inView}
                  scrambleSpeed={30}
                  revealDelay={200}
                >
                  {about.topic2}
                </ScrambleText> */}
                {about.topic2}
              </h5>
              {renderList(about.experience)}
              <div
                className="border-[#1F2937] border-[1px] md:mt-6 mt-4"
                style={{
                  transformOrigin: "left",
                  animation: "slideIn 0.8s ease-out 0.6s forwards",
                  transform: "scaleX(0)",
                }}
              />
            </div>
          </div>

          <div className=" md:space-y-8 space-y-8 md:mt-5 mobile-section-spacing mobile-sidebar-content tablet-sidebar-content">
            <div className="border-[#1F2937] border-[1px] animate-border z-1 md:block hidden" />

            <div
              className="flex flex-col md:space-y-5 space-y-3"
              style={{
                opacity: 0,
                animation: "fadeInUp 0.6s ease-out 0.5s forwards",
              }}
            >
              <h5 className="md:text-2xl text-xl small-mobile-section-title font-bold text-[#1F2937] Inherit transition-colors duration-300 hover:text-cyan-600">
                {/* <ScrambleText
                  trigger={inView}
                  scrambleSpeed={30}
                  revealDelay={200}
                >
                  {about.topic3}
                </ScrambleText> */}
                {about.topic3}
              </h5>
              {renderList(about.educations)}
              <div
                className="border-[#1F2937] border-[1px]  md:mt-6 mt-4"
                style={{
                  transformOrigin: "left",
                  animation: "slideIn 0.8s ease-out 0.7s forwards",
                  transform: "scaleX(0)",
                }}
              />
            </div>

            <div
              className="flex flex-col md:space-y-5 space-y-3"
              style={{
                opacity: 0,
                animation: "fadeInUp 0.6s ease-out 0.6s forwards",
              }}
            >
              <h5 className="md:text-2xl text-xl small-mobile-section-title font-bold text-[#1F2937] Inherit transition-colors duration-300 hover:text-cyan-600">
                {/* <ScrambleText
                  trigger={inView}
                  scrambleSpeed={30}
                  revealDelay={200}
                >
                  {about.topic4}
                </ScrambleText> */}
                {about.topic4}
              </h5>
              {renderList(about.skills)}
              <div
                className="border-[#1F2937] border-[1px] md:mt-6 mt-4"
                style={{
                  transformOrigin: "left",
                  animation: "slideIn 0.8s ease-out 0.8s forwards",
                  transform: "scaleX(0)",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
