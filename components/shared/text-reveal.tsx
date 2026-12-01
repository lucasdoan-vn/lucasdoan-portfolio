"use client"

import React from "react";
import { motion } from "motion/react";

export default function TextReveal({children} : {children?: React.ReactNode}) {
    return (
        <motion.div
            className="relative overflow-hidden"
            initial="rest"
            whileHover="hover"
            animate="rest"
        >
            <motion.div
                variants={{ rest: { y: "0%" }, hover: { y: "-100%" } }}
                transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
            >
                {children}
            </motion.div>

            <motion.div
                aria-hidden="true"
                className="absolute inset-0 select-none"
                variants={{ rest: { y: "100%" }, hover: { y: "0%" } }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            >
                {children}
            </motion.div>
        </motion.div>
    );
}