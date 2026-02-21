import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ContainerTextFlipProps {
  words?: string[];
  interval?: number;
  className?: string;
  textClassName?: string;
  animationDuration?: number;
  highlightPrefix?: boolean;
}

export function ContainerTextFlip({
  words = ["better", "modern", "beautiful", "awesome"],
  interval = 3000,
  className,
  textClassName,
  animationDuration = 700,
  highlightPrefix = false,
}: ContainerTextFlipProps) {
  const id = useId();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const textRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!textRef.current) return;
    setWidth(textRef.current.scrollWidth + 28);
  }, [currentWordIndex, words]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);

    return () => window.clearInterval(intervalId);
  }, [words, interval]);

  const currentWord = words[currentWordIndex] ?? "";
  const lastSpaceIndex = currentWord.lastIndexOf(" ");

  return (
    <motion.span
      layout
      layoutId={`flip-container-${id}`}
      animate={{ width }}
      transition={{ duration: animationDuration / 2000, ease: "easeInOut" }}
      className={cn("relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap", className)}
    >
      <motion.span
        key={`${currentWord}-${id}`}
        layoutId={`flip-word-${currentWord}-${id}`}
        transition={{ duration: animationDuration / 1000, ease: "easeInOut" }}
        className={cn("inline-flex items-center justify-center", textClassName)}
        ref={textRef}
      >
        {currentWord.split("").map((letter, index) => (
          <motion.span
            key={`${currentWord}-${index}`}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: index * 0.02, duration: animationDuration / 1400 }}
            className={cn(highlightPrefix && index < lastSpaceIndex ? "text-primary" : "text-inherit")}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </motion.span>
    </motion.span>
  );
}
