"use client";

import { useInView } from "@/hooks/InViewHook";
import { ScrambleText } from "@/hooks/scrambleText/ScrambleText";
import { content } from "@/public/content";
import { ProjectCard } from "./layouts/PorjectCard";
import logoSet from "@/assets/images/logoSet.png";
import Image from "next/image";

export default function Projects() {
  const { ref, inView } = useInView(0.3);
  const projects = content?.projects;

  return (
    <>
      <style jsx>{`
        /* Horizontal scroll for desktop */
        .projects-scroll-container {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
        }

        .projects-scroll-container::-webkit-scrollbar {
          height: 8px;
        }

        .projects-scroll-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .projects-scroll-container::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
        }

        .projects-scroll-container::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }

        /* Vertical scroll for mobile */
        .projects-scroll-container-small {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
        }

        .projects-scroll-container-small::-webkit-scrollbar {
          width: 8px;
        }

        .projects-scroll-container-small::-webkit-scrollbar-track {
          background: transparent;
        }

        .projects-scroll-container-small::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
        }

        .projects-scroll-container-small::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>

      <section
        ref={ref}
        id="projects"
        className="min-h-screen bg-black py-10 px-4 sm:py-12  md:px-8 lg:py-20 lg:px-16 xl:py-24 xl:px-24 2xl:px-24 flex flex-col"
      >
        <div className="flex flex-col md:flex-row md:gap-4 mb-12 px-4 md:px-8 lg:px-16 xl:px-24 2xl:px-24">
          <h2 className="text-[2rem] md:text-5xl font-bold text-white">
            <ScrambleText trigger={inView}>{projects.title1}</ScrambleText>
          </h2>
          <h2 className="text-[2rem] md:text-5xl font-bold text-[#6B7280]">
            <ScrambleText trigger={inView}>{projects.title2}</ScrambleText>
          </h2>
        </div>

        <div className="projects-scroll-container-small md:hidden relative overflow-y-auto overflow-x-hidden py-5 px-4 max-h-[70vh]">
          <div className="flex flex-col items-center">
            {projects.projects.map((project, index) => (
              <ProjectCard
                key={index}
                bgColor={project.bgColor}
                title={project.name}
                projectNumber={project.id}
                role={project.role}
                problem={project.problem}
                image={project.image}
                link={project.link}
                technologies={project.technologies}
                moreDetails={project.moreDetails}
              />
            ))}
          </div>
        </div>

        <div className="projects-scroll-container hidden md:block relative overflow-x-auto overflow-y-hidden py-8 px-8 lg:px-16 xl:px-24 2xl:px-24">
          <div className="flex gap-0 flex-nowrap w-max">
            {projects.projects.map((project, index) => (
              <ProjectCard
                key={index}
                bgColor={project.bgColor}
                title={project.name}
                projectNumber={project.id}
                role={project.role}
                problem={project.problem}
                image={project.image}
                link={project.link}
                technologies={project.technologies}
                moreDetails={project.moreDetails}
              />
            ))}
          </div>
        </div>

        <div className="project-card relative w-80 h-[500px] md:w-[380px] md:h-[500px] lg:w-[350px] lg:h-[750px] cursor-pointer flex-shrink-0 overflow-hidden group mt-15 px-4 items-center">
          <div className="card-face absolute w-full h-full p-6 bg-black transition-all duration-300">
            <div className="h-full flex flex-col text-white">
              <div className="relative w-full h-[200px] md:h-[280px] lg:h-[380px] mb-6 overflow-hidden transition-all duration-300">
                <Image
                  src={logoSet}
                  alt="Graphic Design Portfolio"
                  fill
                  className="object-contain"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight tracking-tight">
                    <ScrambleText
                      trigger={inView}
                      scrambleSpeed={30}
                      revealDelay={200}
                    >
                      {"Graphic Design"}
                    </ScrambleText>
                  </h2>

                  <p className="text-sm md:text-base text-white/70 leading-relaxed mb-4">
                    Brand identities, logos, and visual systems crafted with
                    attention to detail and creative vision.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 text-xs border border-white/30 rounded-full">
                      Logo Design
                    </span>
                    <span className="px-3 py-1 text-xs border border-white/30 rounded-full">
                      Branding
                    </span>
                    <span className="px-3 py-1 text-xs border border-white/30 rounded-full">
                      Typography
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-white/50 group-hover:text-white transition-colors duration-300">
                  <span>Contact me for more information</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
          </div>
        </div>
      </section>
    </>
  );
}
