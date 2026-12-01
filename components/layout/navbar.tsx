import Link from "next/link";
import TextReveal from "../shared/text-reveal";
import { cn } from "cn";

type NavItemProps = {
    link: string,
    label: string,
}

const navItems : NavItemProps[] = [
    {
        link: "1",
        label: "Work"
    },
    {
        link: "2",
        label: "Our Team"
    },
    {
        link: "3",
        label: "Ask"
    },
];

function NavItem({link, label} : NavItemProps & {}) {
    return (
        <Link className={cn("uppercase font-semibold")} href={link || "#"}>
            <TextReveal>{label}</TextReveal>
        </Link>
    );
}

export default function NavBar({className} : {
    className?: string 
}) {
    return (
        <nav className={cn(className, "w-full h-full flex gap-6 items-center justify-center")}>
            {
                navItems.map((navItem) => 
                    <NavItem key={navItem.link} link={navItem.link} label={navItem.label}/>
            )}
        </nav>
    );
}