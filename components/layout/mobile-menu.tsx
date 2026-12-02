import { useEffect, useState } from "react"

import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Logo from "./logo"
import { Mail } from "jiggicons-react"
import { Menu } from "lucide-react"
import TextReveal from "../shared/text-reveal"
import { cn } from "cn"

type NavItemProps = {
    link: string,
    label: string,
}

const navItems : NavItemProps[] = [
    {
        link: "/",
        label: "Home"
    },
    {
        link: "2",
        label: "Work"
    },
    {
        link: "3",
        label: "Our Team"
    },
    {
        link: "4",
        label: "Blog"
    },
];

const socialLinks : NavItemProps[] = [
  {
        link: "/",
        label: "Dribbble"
    },
    {
        link: "2",
        label: "LinkedIn"
    },
    {
        link: "3",
        label: "Upwork"
    },
    {
        link: "4",
        label: "GitHub"
    },
    {
        link: "5",
        label: "Threads"
    },
];

function NavItem({link, label, index} : NavItemProps & {index: number}) {
    return (
        <Link className={cn("w-full flex justify-between items-baseline py-6 border-b ")} href={link || "#"}>
            <div className="uppercase font-semibold text-[12vw] leading-[0.8em]">
              <TextReveal>{label}</TextReveal>
            </div>
            <p className="h-fit text-[5vw] leading-[0.75em]">0{index}</p>
        </Link>
    );
}

export function MobileMenu() {
  const [time, setTime] = useState("--:--")

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }))
    }

    updateTime()
    const intervalId = window.setInterval(updateTime, 60_000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <div className="hidden max-md:block">
        <Sheet>
            <SheetTrigger render={<Button variant="outline" className="h-12 w-12 rounded-full border-none"><Menu className="size-6"/></Button>} />
            <SheetContent side="top" className="z-200 hidden max-md:grid grid-rows-[auto_1fr_auto] bg-primary text-primary-foreground">
                <SheetHeader className="border-b">
                  <Logo />
                </SheetHeader>
                <div className="px-4">
                  {
                    navItems.map((navItem, index) => <NavItem key={navItem.link} link={navItem.link} label={navItem.label} index={index + 1}/>
                  )}
                </div>
                <SheetFooter className="w-full grid grid-rows-[auto_auto_auto] gap-6">
                  <Button type="submit" className="bg-accent text-accent-foreground rounded-full uppercase h-15 text-xl">
                    <Mail className="size-8"/>
                    Get in touch
                  </Button>

                  <div className="flex justify-between"> 
                    {
                      socialLinks.map((navItem) => 
                        <Link key={navItem.link} href={navItem.link} className="text-[16px]">
                          {navItem.label}
                        </Link>
                    )}
                  </div>

                  <div className="text-[16px] text-primary-foreground/50">
                    Vietnam • {time} GMT +7
                  </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    </div>
  )
}
