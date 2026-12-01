"use client";

import { cn } from "cn";
import { motion } from "motion/react";

interface TextBlurRevealProps {
  text: string;
  className?: string;
  /** Class riêng cho các từ nhấn (ví dụ gradient, màu accent) */
  accentClassName?: string;
  /** Vị trí (bắt đầu từ 0) của các từ cần nhấn */
  accentedWords?: number[];
  /** Độ trễ giữa các từ (giây) */
  stagger?: number;
  /** Thời gian chạy mỗi từ (giây) */
  duration?: number;
  /** Trì hoãn trước khi bắt đầu (giây) */
  delay?: number;
  onComplete?: () => void;
}

export default function TextBlurReveal({
  text,
  className,
  accentClassName,
  accentedWords = [],
  stagger = 0.1,
  duration = 0.65,
  delay = 0,
  onComplete
}: TextBlurRevealProps) {
  const words = text.split(" ");

  return (
    <span className="flex flex-wrap justify-center gap-x-[0.4em] gap-y-0.5">
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0, y: 22, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration,
            delay: delay + i * stagger,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className={cn(
            className,
            accentedWords.includes(i) && accentClassName
          )}
          onAnimationComplete={i === words.length - 1 ? onComplete : undefined}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}