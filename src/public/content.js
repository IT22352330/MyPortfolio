import homeLogo from "../assets/icons/Home.png";
import aboutLogo from "../assets/icons/About.png";
import projectLogo from "../assets/icons/Projects.png";
import ReactLog from "../assets/lan_Icons/physics.png";
import NodeLog from "../assets/lan_Icons/node-js.png";
import JavaLog from "../assets/lan_Icons/java.png";
import HtmlLog from "../assets/lan_Icons/html.png";
import CLog from "../assets/lan_Icons/c-.png";
import CPlusLog from "../assets/lan_Icons/c-sharp.png";
import TypescriptLog from "../assets/lan_Icons/typescript.png";
import NETLog from "../assets/lan_Icons/physics.png";
import JavaScriptLog from "../assets/lan_Icons/java-script.png";
import PythonLog from "../assets/lan_Icons/python.png";
import LinuxLog from "../assets/lan_Icons/linux.png";
import PhotoshopLog from "../assets/lan_Icons/photoshop.png";
import IllustratorLog from "../assets/lan_Icons/illustrator.png";
import AfterEffectLog from "../assets/lan_Icons/after-effects.png";
import IndesignLog from "../assets/lan_Icons/indesign.png";

export const content = {
  links: [
    { label: "Home", href: "#home", icon: homeLogo },
    { label: "About", href: "#about", icon: aboutLogo },
    { label: "Projects", href: "#projects", icon: projectLogo },
  ],
  home: {
    title1: "Malith",
    title2: "Gihan",
    subRole: [
      "Software Engineering Undergraduate",
      "React Native Developer",
      "UI/UX Designer",
    ],
    description:
      "Engineering tomorrow through code, design, and intelligent systems",
    button1: "View My Work",
    button2: "Let's Collaborate",
    floatingTex1: "Future Vision",
    floatingTex2: "Contact & Links",
    robotText: "Hey! Maybe I can help you.",
    styleText: "𓂀 ✦ 𓆣 ✹ 𓊹 ✦ 𓏏 ✺ 𓇳 ✦ 𓉔 ✶ 𓇼 𓂀 ✦ 𓆣 ✹ 𓊹 ✦ 𓏏 ✺ 𓇳 ✦ 𓉔 ✶ 𓇼",
  },
  about: {
    title1: "About",
    title2: "Me",
    topic1: "Bio",
    topic2: "Experience",
    topic3: "Education",
    topic4: "Skills",
    bioDescription: `I’m Malith Gihan, a Software Engineering undergraduate and React
                Native developer, driven to craft digital solutions that shape
                the future. With hands-on experience in mobile development,
                system design, and graphics, I bring a balance of creativity and
                technical precision to every project.`,
    experience: [
      {
        title: "React Native Intern Developer",
        subTitle:
          "Mobile application development, contact management, order tracking, real-time updates.",
      },
      {
        title: "Freelance Graphic Designer ",
        subTitle: "Branding, UI/UX design, digital illustrations.",
      },
    ],
    educations: [
      { title: "BSc (Hons) in Software Engineering", subTitle: "Ongoing" },
      { title: "Diploma in Physiology", subTitle: "Ongoing" },
      {
        title: "Diploma in English Language and Literature",
        subTitle: "Completed",
      },
      { title: "Diploma in Graphic Design", subTitle: "Completed" },
    ],
    skills: [
      {
        title: "Technical",
        subTitle:
          "React Native, React, Node.js, Docker, Redux, Tailwind, MongoDB, REST APIs, Microservices.",
      },
      {
        title: "Soft",
        subTitle:
          "Communication, teamwork, adaptability, problem-solving, leadership.",
      },
    ],
    logos: [
      { icon: ReactLog, alt: "React" },
      { icon: JavaLog, alt: "Java" },
      { icon: NodeLog, alt: "Node.js" },
      { icon: JavaScriptLog, alt: "JavaScript" },
      { icon: HtmlLog, alt: "HTML" },
      { icon: PythonLog, alt: "Python" },
      { icon: CLog, alt: "C Language" },
      { icon: CPlusLog, alt: "C++" },
      { icon: TypescriptLog, alt: "TypeScript" },
      { icon: NETLog, alt: ".NET" },
      { icon: LinuxLog, alt: "Linux" },
      { icon: PhotoshopLog, alt: "Adobe Photoshop" },
      { icon: IllustratorLog, alt: "Adobe Illustrator" },
      { icon: AfterEffectLog, alt: "Adobe After Effects" },
      { icon: IndesignLog, alt: "Adobe InDesign" },
    ],
  },
  projects: [
    { name: "Food Delivery App", tech: "React, Node.js", link: "#" },
    { name: "Smart Traffic System", tech: "TinyML, Edge Computing", link: "#" },
  ],
  contact: {
    email: "malith@example.com",
    phone: "+94 77 123 4567",
  },
};
