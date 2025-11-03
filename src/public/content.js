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
import InDesignLog from "../assets/lan_Icons/indesign.png";
import Robot from "@/assets/images/delivery_robot.png";
import Trans from "@/assets/images/trans.png";
import Delivery from "@/assets/images/delivery boy on scooter.png";
import Truck from "@/assets/images/delivery truck yellow.png";
import Medicine from "@/assets/images/blue capsule with granules.png";
import Laptop from "@/assets/images/top view of laptop, two sheets of paper, cup of tea, pencil and pins.png";
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  Home,
  Info,
  FolderKanban,
} from "lucide-react";

export const content = {
  links: [
    { label: "Home", href: "#home", icon: Home },
    { label: "About", href: "#about", icon: Info },
    { label: "Projects", href: "#projects", icon: FolderKanban },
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
  contact: {
    title: "Contact & Links",
    links: [
      {
        label: "Email",
        value: "malithgihan099@gmail.com",
        href: "mailto:malithgihan099@gmail.com",
        icon: Mail,
        external: false,
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/MalithGihan",
        href: "https://linkedin.com/in/malith-gihan-",
        icon: Linkedin,
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/MalithGihan",
        href: "https://github.com/MalithGihan",
        icon: Github,
        external: true,
      },
      {
        label: "Behance",
        value: "behance.net/MalithGihan",
        href: "https://behance.net/MalithGihan",
        customIcon: "Bē",
        iconClassName:
          "bg-gray-800 rounded flex items-center justify-center text-white text-xs font-bold",
        external: true,
      },
      {
        label: "Phone",
        value: "+94 70 338 7938",
        href: "tel:+94703387938",
        icon: Phone,
        external: false,
      },
    ],
    cv: {
      text: "Please download CV from",
      linkText: "here",
      link: "/assets/cv/Malith_Gihan_Resume.pdf",
      qr: true,
    },
  },
  about: {
    title1: "About",
    title2: "Me",
    topic1: "Bio",
    topic2: "Experience",
    topic3: "Education",
    topic4: "Skills",
    bioDescription: `I’m Malith Gihan — a Software Engineering undergraduate, React Native and Full-Stack Developer passionate about crafting impactful digital solutions that shape the future. With hands-on experience in mobile and web application development, system design, and graphic design, I bring a blend of creativity and technical precision to every project.\n\nBeyond development, I’m continuously exploring new technologies and improving my skills in emerging fields like prompt engineering to stay ahead in the evolving tech landscape.`,
    experience: [
      {
        title: "React Native Mobile App Developer",
        subTitle:
          "Mobile application development, contact management, order tracking, real-time updates.",
      },
      {
        title: "Full-Stack Developer",
        subTitle:
          "Web application development, RESTful APIs, database management, user authentication.",
      },
      {
        title: "Freelance Graphic Designer",
        subTitle: "Branding, UI/UX design, digital illustrations.",
      },
    ],
    educations: [
      {
        title: "BSc (Hons) in Software Engineering",
        subTitle: "Ongoing - 2026",
      },
      { title: "Diploma in Physiology", subTitle: "Ongoing" },
      {
        title: "Diploma in English Language and Literature",
        subTitle: "Completed - 2023",
      },
      { title: "Diploma in Graphic Design", subTitle: "Completed - 2020" },
    ],
    skills: [
      {
        title: "Technical",
        subTitle:
          "React Native, React, Next.js, Node.js, .NET, Spring Boot, Go, Python, Redux, Tailwind, MongoDB, REST APIs, Monolithic, Microservices.",
      },
      {
        title: "OS & Tools",
        subTitle:
          "Windows, Linux, Docker, Git, Draw.io, ZAP, AWS, Azure, Visual Studio Code, Android Studio, IntelliJ IDEA, Eclipse, Postman.",
      },
      {
        title: "Soft",
        subTitle:
          "Communication, teamwork, adaptability, problem-solving, leadership, prompt engineering, project management.",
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
      { icon: InDesignLog, alt: "Adobe InDesign" },
    ],
  },
  projects: {
    title1: "Projects & ",
    title2: "Case Studies",
    projects: [
      {
        id: 1,
        name: "Microservices Food Delivery System",
        role: "Full-Stack Developer",
        problem:
          "Local restaurants lacked a unified platform for online food delivery and order management.",
        bgColor: "#1F2937",
        link: "https://github.com/IT22000644/GrubGo",
        image: Delivery,
        technologies: [
          "React + Typescript",
          "Node.js",
          "Express",
          "MongoDB",
          "Docker",
          "Kubernetes",
          "Minikube",
          "RESTful APIs",
        ],
        moreDetails:
          "This project implements a microservices architecture to enhance scalability and maintainability. \n\nEach service, such as user management, restaurant management, order processing, and delivery tracking, operates independently, allowing for seamless updates and deployments. \n\nThe system features real-time order tracking, secure payment processing, and an intuitive user interface for both customers and restaurant staff.",
      },
      {
        id: 2,
        name: "SE-ES Translator Mobile App",
        role: "UI Designer & App Developer",
        problem:
          "Mobile app built with React Native & Firebase to support real-time translations between Sinhala-English.",
        bgColor: "#06B6D4",
        link: "https://github.com/MalithGihan/SE-ES-Translator",
        image: Trans,
        technologies: [
          "React Native",
          "Firebase",
          "Google Cloud Functions",
          "MongoDB",
          "Expo",
        ],
        moreDetails:
          "This app utilizes machine learning models for accurate translations, featuring a user-friendly interface designed for seamless interactions. \n\nIt supports text, providing instant translations to enhance communication between Sinhala and English speakers.",
      },
      {
        id: 3,
        name: "Digital Clinic Book",
        role: "UI/UX Designer & Developer",
        problem:
          "A mobile app to manage and schedule medical appointments, access health records, and receive medication reminders.",
        bgColor: "#6B7280",
        link: "https://github.com/MalithGihan/CareConnect",
        image: Medicine,
        technologies: [
          "React Native",
          "Firebase",
          "Google Cloud Functions",
          "MongoDB",
          "Expo",
        ],
        moreDetails:
          "CareConnect is designed to streamline healthcare management for patients. \n\nThe app allows users to easily book appointments with healthcare providers, view and manage their medical records, and receive timely reminders for medication and upcoming appointments. \n\nWith a focus on user experience, CareConnect aims to make healthcare more accessible and organized.",
      },
      {
        id: 4,
        name: "Vehicle Management System",
        role: "UI/UX Designer & Backend Developer",
        problem:
          "A web application to manage vehicle hire management, vehicle maintenance schedules, track repairs, and monitor fuel consumption for fleet management.",
        bgColor: "#1F2937",
        link: "https://github.com/hxshan/itp-vms",
        image: Truck,
        technologies: [
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "RESTful APIs",
        ],
        moreDetails:
          "The Vehicle Management System is designed to optimize fleet management for businesses. \n\nIt provides features for tracking vehicle bookings, managing maintenance schedules, and monitoring fuel consumption. \n\nWith a focus on efficiency and reliability, this system aims to reduce operational costs and improve overall fleet performance.",
      },
      {
        id: 5,
        name: "TurtleBot3 Maze & RViz2",
        role: "Developer & Designer",
        problem: "Navigate a custom maze with live RViz2 visualization.",
        bgColor: "#06B6D4",
        link: "https://github.com/MalithGihan/robot-maze-simulation",
        image: Robot,
        technologies: [
          "ROS 2 (Jazzy)",
          "Gazebo Sim",
          "RViz2",
          "Nav2",
          "Cartographer",
        ],
        moreDetails: "Custom maze world + SLAM + path planning.",
      },
      {
        id: 6,
        name: "GO-SIM: Microservice Performance Simulator (Ongoing research)",
        role: "Backend Lead — AMG & APD",
        problem:
          "Detect microservice anti-patterns early to cut rework and cost.",
        bgColor: "#6B7280",
        link: "https://github.com/orgs/GoSim-25-26J-441/dashboard",
        image: Laptop,
        technologies: [
          "Go",
          "gRPC + HTTP",
          "Neo4j",
          "Graphviz",
          "Docker",
          "Next.js (TS)",
        ],
        moreDetails:
          "A microservice performance simulator built in Go, designed to model and analyze the performance of microservice architectures. \n\nIt helps identify potential bottlenecks and anti-patterns in microservice designs, allowing developers to optimize their systems before deployment. \n\nThe simulator provides insights into service interactions, latency, and resource utilization, enabling informed decision-making for architecture improvements.",
      },
    ],
  },
  futureVision: {
    title: "Future Vision",
    timeline: [
      {
        year: "2026",
        description:
          "Graduate in **Software Engineering**. Continue research in **Software Architecture**, while also starting to explore **Robotics Engineering** as a side interest.",
        highlight: false,
      },
      {
        year: "2027",
        description:
          "Grow as a **software engineer** specializing in AI-driven systems. Alongside, experiment with robotics projects that merge hardware with intelligent software.",
        highlight: true,
      },
      {
        year: "2029",
        description:
          "Take on lead roles in product development and larger-scale **AI/edge computing** projects. Keep refining robotics knowledge as a parallel passion.",
        highlight: false,
      },
      {
        year: "2030+",
        description:
          "Build my own tech company, focusing on intelligent software systems with potential extensions into **robotics innovations**.",
        highlight: true,
      },
    ],
  },
  chatbot: {
    title: "Chatbot Assistant",
    initialMessages: ["Hello...", "How can I help you?"],
    questions: [
      {
        id: 1,
        buttonText: "Who are you?",
        question: "Who are you?",
        answer:
          "Well, I'm Malith Gihan, a Software Engineering undergraduate and React Native developer passionate about building intelligent, user-friendly applications.",
      },
      {
        id: 2,
        buttonText: "What skills do you have?",
        question: "What skills do you have?",
        answer:
          "I specialize in Web applications, and mobile app development. I'm also experienced in UI/UX design, API integration, and building scalable applications.",
      },
      {
        id: 3,
        buttonText: "Show me your projects",
        question: "Show me your projects",
        answer:
          "I've worked on various projects including mobile applications, web platforms, and automation tools. Check out my portfolio section to see detailed case studies of my work!",
      },
      {
        id: 4,
        buttonText: "How can I contact you?",
        question: "How can I contact you?",
        answer: "",
      },
      {
        id: 5,
        buttonText: "What's your future vision?",
        question: "What's your future vision?",
        answer:
          "I aim to become a leading software engineer specializing in AI-driven systems, while exploring robotics innovations. My goal is to build my own tech company focusing on intelligent software solutions.",
      },
      {
        id: 6,
        buttonText: "How can I contact you?",
        question: "How can I contact you?",
        answer:
          "You can reach me via email at malithgihan099@gmail.com, or connect with me on LinkedIn and GitHub. I'm always open to exciting opportunities and collaborations!",
      },
    ],
  },
};
