"use client";

import { useInView } from "@/hooks/InViewHook";
import { ScrambleText } from "@/hooks/scrambleText/ScrambleText";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";

type ProjectCardProps = {
  bgColor: string;
  projectNumber: number;
  title: string;
  role: string;
  problem: string;
  link: string;
  image: StaticImageData;
  technologies: string[];
  moreDetails: string;
};

export function ProjectCard({
  bgColor,
  projectNumber,
  role,
  problem,
  link,
  title,
  image,
  technologies,
  moreDetails,
}: ProjectCardProps) {
  const { ref, inView } = useInView(0.3);
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <>
      <style jsx>{`
        .project-card-wrapper {
          perspective: 1000px;
          opacity: ${inView ? 1 : 0};
          transform: ${inView ? "translateX(0)" : "translateX(50px)"};
          transition: all 0.6s ease-out;
        }

        .project-card {
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .project-card.flipped {
          transform: rotateY(180deg);
        }

        .card-face {
          backface-visibility: hidden;
        }

        .card-back {
          transform: rotateY(180deg);
        }
        
        /* Enable touch scrolling on mobile */
        .scroll-container {
          -webkit-overflow-scrolling: touch;
        }
      `}</style>

      <div ref={ref} className="project-card-wrapper flex-shrink-0">
        <div
          className={`project-card relative w-80 h-[550px] md:w-[380px] md:h-[500px] lg:w-[350px] lg:h-[750px] cursor-pointer ${
            isFlipped ? "flipped" : ""
          }`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <div
            className="card-face absolute w-full h-full"
            style={{ backgroundColor: bgColor }}
          >
            <div className="h-full flex flex-col text-white p-5">
              <h2 className="text-sm font-semibold opacity-80 mb-3 md:mb-4 flex-shrink-0">
                Project {projectNumber}
              </h2>

              <div className="relative w-full max-w-[120px] h-[120px] md:max-w-[220px] md:h-[220px] mb-3 md:mb-6 mx-auto md:mx-0 flex-shrink-0">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                  sizes="(max-width: 768px) 120px, 220px"
                />
              </div>

              <h2 className="text-lg md:text-2xl lg:text-3xl font-bold mb-3 md:mb-6 leading-tight flex-shrink-0">
                <ScrambleText
                  trigger={inView}
                  scrambleSpeed={30}
                  revealDelay={200}
                >
                  {title}
                </ScrambleText>
              </h2>

              {/* Scrollable container */}
              <div className="flex-1 min-h-0 mb-3 md:mb-6">
                <div className="h-full overflow-y-auto overflow-x-hidden scroll-container custom-scrollbar pr-2">
                  <div className="flex flex-col gap-3 md:gap-4 pb-2">
                    <div className="flex flex-col gap-1 text-xs lg:text-base">
                      <span className="font-semibold opacity-80">
                        <ScrambleText
                          trigger={inView}
                          scrambleSpeed={30}
                          revealDelay={200}
                        >
                          Role:
                        </ScrambleText>
                      </span>
                      <span className="opacity-90 leading-relaxed">
                        <ScrambleText
                          trigger={inView}
                          scrambleSpeed={30}
                          revealDelay={200}
                        >
                          {role}
                        </ScrambleText>
                      </span>
                    </div>

                    <div className="flex flex-col gap-1 text-xs lg:text-base">
                      <span className="font-semibold opacity-80">
                        <ScrambleText
                          trigger={inView}
                          scrambleSpeed={30}
                          revealDelay={200}
                        >
                          Problem:
                        </ScrambleText>
                      </span>
                      <span className="opacity-90 leading-relaxed">
                        <ScrambleText
                          trigger={inView}
                          scrambleSpeed={30}
                          revealDelay={200}
                        >
                          {problem}
                        </ScrambleText>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs md:text-sm opacity-80 flex-shrink-0">
                <span>
                  <ScrambleText
                    trigger={inView}
                    scrambleSpeed={30}
                    revealDelay={200}
                  >
                    Click to see more
                  </ScrambleText>
                </span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div
            className="card-face card-back absolute w-full h-full p-5 overflow-hidden"
            style={{ backgroundColor: bgColor }}
          >
            <div className="h-full flex flex-col text-white">
              <div className="text-sm font-semibold opacity-80 mb-4 md:mb-6">
                Project {projectNumber}
              </div>

              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                {title}
              </h2>

              <div className="mb-4 md:mb-6">
                <h3 className="text-sm md:text-base mb-2 md:mb-3 font-semibold">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-white/10 rounded-full text-xs border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4 md:mb-6 flex-1 min-h-0">
                <h3 className="text-sm md:text-base mb-2 md:mb-3 font-semibold">
                  More Information
                </h3>
                <div className="max-h-24 md:max-h-40 overflow-y-auto pr-2 scroll-container custom-scrollbar">
                  <div className="text-xs md:text-sm leading-relaxed">
                    {moreDetails.split("\n").map((line, index) => (
                      <p key={index} className="mb-3">
                        {line || "\u00A0"}{" "}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 md:p-4 bg-white/10 rounded-lg text-white font-semibold transition-colors duration-300 hover:bg-white/20 mt-auto text-xs md:text-sm no-underline"
                onClick={(e) => e.stopPropagation()}
              >
                <svg
                  width="18"
                  height="18"
                  className="md:w-5 md:h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>View on GitHub</span>
                <svg
                  width="14"
                  height="14"
                  className="md:w-4 md:h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </Link>

              <div className="mt-2 md:mt-4 text-center text-xs opacity-60">
                <span>Click to flip back</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}