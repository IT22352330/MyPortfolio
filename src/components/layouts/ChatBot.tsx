import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Chatbot from "../../assets/images/chatbot.png";
import UserIcon from "../../assets/images/userImage.png";
import { content } from "@/public/content";

type Message = { type: "bot" | "user"; text: string };

type Question = {
  id: number;
  buttonText: string;
  question: string;
  answer: string;
};

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [availableQuestions, setAvailableQuestions] = useState<Question[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const questionScrollRef = useRef<HTMLDivElement | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    // Prevent double initialization in React strict mode
    if (initialized.current) return;
    initialized.current = true;

    const greeting = content.chatbot.initialMessages;
    greeting.forEach((msg, index) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, { type: "bot", text: msg }]);
      }, index * 1000);
    });

    setTimeout(() => {
      setAvailableQuestions(content.chatbot.questions);
    }, greeting.length * 1000);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Enable horizontal scroll with mouse wheel and drag
  useEffect(() => {
    const scrollElement = questionScrollRef.current;
    if (!scrollElement) return;

    // Mouse wheel horizontal scroll
    const handleWheel = (e: WheelEvent) => {
      if (scrollElement.scrollWidth > scrollElement.clientWidth) {
        e.preventDefault();
        scrollElement.scrollLeft += e.deltaY;
      }
    };

    // Drag to scroll
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      scrollElement.style.cursor = "grabbing";
      startX = e.pageX - scrollElement.offsetLeft;
      scrollLeft = scrollElement.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      scrollElement.style.cursor = "grab";
    };

    const handleMouseUp = () => {
      isDown = false;
      scrollElement.style.cursor = "grab";
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scrollElement.offsetLeft;
      const walk = (x - startX) * 2;
      scrollElement.scrollLeft = scrollLeft - walk;
    };

    scrollElement.addEventListener("wheel", handleWheel, { passive: false });
    scrollElement.addEventListener("mousedown", handleMouseDown);
    scrollElement.addEventListener("mouseleave", handleMouseLeave);
    scrollElement.addEventListener("mouseup", handleMouseUp);
    scrollElement.addEventListener("mousemove", handleMouseMove);

    return () => {
      scrollElement.removeEventListener("wheel", handleWheel);
      scrollElement.removeEventListener("mousedown", handleMouseDown);
      scrollElement.removeEventListener("mouseleave", handleMouseLeave);
      scrollElement.removeEventListener("mouseup", handleMouseUp);
      scrollElement.removeEventListener("mousemove", handleMouseMove);
    };
  }, [availableQuestions]);

  const handleQuestionClick = (question: Question) => {
    setMessages((prev) => [...prev, { type: "user", text: question.question }]);
    setAvailableQuestions([]);

    setTimeout(() => {
      setIsTyping(true);
    }, 500);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { type: "bot", text: question.answer }]);

      setTimeout(() => {
        const remaining = content.chatbot.questions.filter(
          (q) => q.id !== question.id
        );
        setAvailableQuestions(remaining);
      }, 500);
    }, 2000);
  };

  return (
    <div className="flex justify-center items-center z-10">
      <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-150 lg:h-150 rounded-full overflow-hidden shadow-lg bg-gradient-to-tl from-gray-200/70 via-gray-200/50 to-white/10">
        <div className="pt-3 sm:pt-4 md:pt-10 lg:pt-12 pb-2 sm:pb-3 md:pb-4">
          <h1 className="text-sm sm:text-base md:text-2xl lg:text-3xl font-bold text-[#1F2937] text-center px-6 pb-6">
            {content.chatbot.title}
          </h1>
        </div>

        <div
          ref={scrollRef}
          className="overflow-y-auto h-[calc(100%-120px)] sm:h-[calc(100%-140px)] md:h-[calc(100%-240px)] lg:h-[calc(100%-320px)] px-3 sm:px-4 md:px-8 lg:px-12 pb-3 sm:pb-4 custom-scrollbar"
        >
          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2 sm:gap-3 items-start animate-slideIn ${
                  msg.type === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div className="relative w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 flex-shrink-0">
                  <Image
                    src={msg.type === "bot" ? Chatbot : UserIcon}
                    alt={msg.type}
                    fill
                    className="object-contain rounded-full"
                  />
                </div>

                <div
                  className={`max-w-[70%] p-2 sm:p-2.5 md:p-4 rounded-2xl shadow-sm text-[10px] sm:text-xs md:text-base leading-relaxed ${
                    msg.type === "user"
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-tr-none"
                      : "bg-gradient-to-r from-cyan-50 to-blue-50 text-[#4B5563] rounded-tl-none"
                  }`}
                >
                  {msg.text ===
                  "You can reach me via email at malithgihan099@gmail.com, or connect with me on LinkedIn and GitHub. I'm always open to exciting opportunities and collaborations!" ? (
                    <div className="flex flex-col gap-2 text-[10px] sm:text-xs md:text-sm">
                      <p className="font-semibold text-[#1F2937]">
                        📬 Let’s connect!
                      </p>
                      <p>
                        📧{" "}
                        <a
                          href="mailto:malithgihan099@gmail.com"
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          malithgihan099@gmail.com
                        </a>
                      </p>
                      <p>
                        💼{" "}
                        <a
                          href="https://www.linkedin.com/in/malithgihan"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          LinkedIn
                        </a>
                      </p>
                      <p>
                        💻{" "}
                        <a
                          href="https://github.com/malithgihan"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          GitHub
                        </a>
                      </p>
                    </div>
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 sm:gap-3 items-start animate-slideIn">
                <div className="relative w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 flex-shrink-0">
                  <Image
                    src={Chatbot}
                    alt="bot"
                    fill
                    className="object-contain rounded-full"
                  />
                </div>
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-2 sm:p-2.5 md:p-4 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-2 sm:bottom-4 md:bottom-8 md:left-25 md:right-30 left-15 right-10">
          <div
            ref={questionScrollRef}
            className="overflow-x-auto hide-scrollbar px-3 sm:px-4 md:px-8 lg:px-12 cursor-grab select-none"
          >
            <div className="flex gap-2 sm:gap-2.5 md:gap-3 pb-1 sm:pb-2">
              {availableQuestions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => handleQuestionClick(q)}
                  className="px-2.5 sm:px-3 md:px-6 py-1.5 sm:py-2 md:py-3 bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white rounded-full text-[10px] sm:text-xs md:text-md font-medium shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 animate-fadeIn whitespace-nowrap flex-shrink-0 pointer-events-auto"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {q.buttonText}
                </button>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.05);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 0, 0, 0.3);
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          .animate-slideIn {
            animation: slideIn 0.4s ease-out forwards;
          }
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out forwards;
          }
          .delay-100 {
            animation-delay: 0.1s;
          }
          .delay-200 {
            animation-delay: 0.2s;
          }
        `}</style>
      </div>
    </div>
  );
}
