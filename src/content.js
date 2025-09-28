import homeLogo from "./assets/icons/Home.png";
import aboutLogo from "./assets/icons/About.png";
import projectLogo from "./assets/icons/Projects.png";

export const content = {
   links : [
    { label: "Home", href: "#home", icon: homeLogo },
    { label: "About", href: "#about", icon: aboutLogo },
    { label: "Projects", href: "#projects", icon: projectLogo },
  ],
  home: {
    title1: "Malith",
    title2: "Gihan",
    subRole:["Software Engineering Undergraduate", "React Native Developer", "UI/UX Designer"],
    description: "Engineering tomorrow through code, design, and intelligent systems",
    button1:"View My Work",
    button2:"Let's Collaborate",
    floatingTex1:"Future Vision",
    floatingTex2:"Contact & Links",
    robotText:"Hey! Maybe I can help you.",
    styleText: '𓂀 ✦ 𓆣 ✹ 𓊹 ✦ 𓏏 ✺ 𓇳 ✦ 𓉔 ✶ 𓇼 𓂀 ✦ 𓆣 ✹ 𓊹 ✦ 𓏏 ✺ 𓇳 ✦ 𓉔 ✶ 𓇼',
  },
  about: {
    title: "About Me",
    description: `I’m Malith Gihan, a Software Engineering undergraduate with experience 
    in React Native, TypeScript, Python, Go, Spring Boot, and software architecture. 
    I also have a background in graphic design.`,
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
