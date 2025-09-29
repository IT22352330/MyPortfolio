import { useEffect, useRef, useState } from "react";
import { ScrambleTextProps } from "./ScrambleText.types";

export const ScrambleText = ({
  children,
  className = "",
  scrambleSpeed = 50,
  revealDelay = 100,
  trigger = true,
  scrambleChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*",
}: ScrambleTextProps) => {
  const [displayText, setDisplayText] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const originalText = typeof children === "string" ? children : "";

  const scrambleEffect = () => {
    if (!originalText) return;

    setIsAnimating(true);
    let iteration = 0;
    const maxIterations = originalText.length;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        originalText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";

            // After iteration reaches index, lock character
            return iteration >= index
              ? originalText[index]
              : scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
          })
          .join("")
      );

      iteration++;

      if (iteration > maxIterations) {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        setDisplayText(originalText);
        setIsAnimating(false);
      }
    }, scrambleSpeed);
  };

  useEffect(() => {
    if (trigger && originalText) {
      // Start fully scrambled
      setDisplayText(
        originalText
          .split("")
          .map((char) =>
            char === " "
              ? " "
              : scrambleChars[Math.floor(Math.random() * scrambleChars.length)]
          )
          .join("")
      );

      timeoutRef.current = setTimeout(() => {
        scrambleEffect();
      }, revealDelay);
    } else if (!trigger) {
      setDisplayText(originalText);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [trigger, originalText]);

  return (
    <span
      className={`${className} font-sans`}
      style={{ letterSpacing: "0.02em" }}
    >
      {displayText || originalText}
    </span>
  );
};
