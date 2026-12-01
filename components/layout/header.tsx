"use client"

import {motion, useMotionValueEvent, useScroll} from "motion/react";

import { Button } from "../ui/button";
import Container from "../shared/container";
import ContainerCell from "../shared/container-cell";
import Logo from "./logo";
import { Mail, } from "../jiggicons";
import { MobileMenu } from "./mobile-menu";
import NavBar from "./navbar";
import TextReveal from "../shared/text-reveal";
import { cn } from "cn"
import { useIntro } from "@/components/providers/intro-provider";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

const ease = [0.76, 0, 0.24, 1] as const;

export default function Header({children, className} : {
    children?: React.ReactNode,
    className?: string 
}) {
    const { done } = useIntro();
    const {scrolled, direction} = useScrollDirection();
    
    return (
        <header className={cn(className, "w-full h-auto")}>
            <motion.div className="" 
                        initial={{opacity: 0}}
                        animate={{ 
                            opacity: done ? 1 : 0,
                            y: scrolled ? direction == "down" ? "-100%" : "0%" : "0%"
                        }}
                        transition={{
                            delay: 0.3,
                            duration: 0.3,
                        }}
            >
                <Container gridClassName="grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] lg:grid-cols-[1fr_auto_1fr]">
                    {children}
                    <ContainerCell className="items-center">
                        <Logo />
                    </ContainerCell>
                    <ContainerCell className="max-md:hidden flex items-center justify-center">
                        <NavBar className="w-auto justify-center" />
                    </ContainerCell>
                    <ContainerCell className="flex items-center justify-end">
                        <Button size={"lg"} className="rounded-full cursor-pointer p-4 h-12 max-md:hidden">
                            <Mail className="size-6"/>
                            <TextReveal>
                                <p className="text-[16px] uppercase">
                                    Contact
                                </p>
                            </TextReveal>
                        </Button>
                        <MobileMenu/>
                    </ContainerCell>
                </Container>
            </motion.div>
        </header>
    );
}