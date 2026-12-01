"use client"

import { cn } from "cn";
import {motion} from "motion/react";
import { useIntro } from "../providers/intro-provider";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

const layers = [
    { blur: 1,  in: 0,  full: 16, hold: 32,  out: 48 },
    { blur: 2,  in: 16, full: 32, hold: 48,  out: 64 },
    { blur: 4,  in: 32, full: 48, hold: 64,  out: 80 },
    { blur: 8,  in: 48, full: 64, hold: 80,  out: 92 },
    { blur: 16, in: 64, full: 80, hold: 92,  out: 100 },
    { blur: 28, in: 80, full: 92, hold: 100, out: 101 },
];

export default function TopBlur({ className }: { className?: string }) {
    const { done } = useIntro();
    const {scrolled, direction} = useScrollDirection();

    const hidden = !done || (scrolled && direction === "down");
        
    return (
        <motion.div
            animate={{ y: hidden ? "-100%" : "0%" }}
            transition={{
                delay: 0.3,
                duration: 0.3,
            }}
            aria-hidden="true"
            className={cn(
                "pointer-events-none fixed inset-x-0 top-0 z-40 h-32",
                className
            )}
        >
            <div className="absolute inset-0">
                {layers.map((l) => {
                    const mask = `linear-gradient(to top, transparent ${l.in}%, black ${l.full}%, black ${l.hold}%, transparent ${l.out}%)`;
                    return (
                        <div
                            key={l.blur}
                            className="absolute inset-0"
                            style={{
                                backdropFilter: `blur(${l.blur}px)`,
                                WebkitBackdropFilter: `blur(${l.blur}px)`,
                                maskImage: mask,
                                WebkitMaskImage: mask,
                            }}
                        />
                    );
                })}
            </div>

            <div className="absolute inset-0 bg-linear-to-t from-transparent to-background/60" />
        </motion.div>
    );
}