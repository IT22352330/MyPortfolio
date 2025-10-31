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
        className="min-h-screen bg-black py-10 px-4 sm:py-12 md:py-16 md:px-8 lg:py-20 lg:px-16 xl:py-24 xl:px-24 2xl:px-24 flex flex-col"
      >
        <div className="mb-12 px-4 md:px-8 lg:px-16 xl:px-24 2xl:px-24">
          <h2 className="text-[2rem] md:text-5xl font-bold text-white m-0">
            <ScrambleText trigger={inView}>{projects.title}</ScrambleText>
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
              />
            ))}
          </div>
          <div className="flex lg:px-16 xl:px-24 2xl:px-24 min-w-min">
            <div
              className={`project-card relative w-80 h-[500px] md:w-[380px] md:h-[500px] lg:w-[350px] lg:h-[750px] cursor-pointer`}
            >
              <div className="card-face absolute w-full h-full p-5 overflow-hidden bg-black">
                <div className="h-full flex flex-col text-white">
                  <div className="relative w-[300px] h-[380px] md:w-[300px] md:h-[380px] mb-6">
                    <Image
                      src={logoSet}
                      alt={""}
                      fill
                      className="object-fill"
                      priority
                    />
                  </div>

                  <h2 className="text-[1.75rem] md:text-[2rem] lg:text-4xl font-bold mb-6 leading-tight">
                    <ScrambleText
                      trigger={inView}
                      scrambleSpeed={30}
                      revealDelay={200}
                    >
                      {"More Coming Soon!"}
                    </ScrambleText>
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="projects-scroll-container hidden md:block relative overflow-x-auto overflow-y-hidden py-8 px-8 -mx-8 lg:px-16 lg:-mx-16 xl:px-24 xl:-mx-24 2xl:px-24 2xl:-mx-24">
          <div className="flex lg:px-16 xl:px-24 2xl:px-24 min-w-min">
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
              />
            ))}
          </div>
          <div className="flex lg:px-16 xl:px-24 2xl:px-24 min-w-min">
            <div
              className={`project-card relative w-80 h-[500px] md:w-[380px] md:h-[500px] lg:w-[350px] lg:h-[750px] cursor-pointer`}
            >
              <div className="card-face absolute w-full h-full p-5 overflow-hidden bg-black">
                <div className="h-full flex flex-col text-white">
                  <div className="relative w-[100px] h-[180px] md:w-[300px] md:h-[380px] mb-6">
                    <Image
                      src={logoSet}
                      alt={""}
                      fill
                      className="object-fill"
                      priority
                    />
                  </div>

                  <h2 className="text-[1.75rem] md:text-[2rem] lg:text-4xl font-bold mb-6 leading-tight">
                    <ScrambleText
                      trigger={inView}
                      scrambleSpeed={30}
                      revealDelay={200}
                    >
                      {"More Coming Soon!"}
                    </ScrambleText>
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
