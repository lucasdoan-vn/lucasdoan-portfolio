import React from "react"
import { cn } from "cn"

export default function Container({
    children,
    className,
    gridClassName,
    fullWidth = false,
}: {
    children?: React.ReactNode,
    className?: string,
    gridClassName?: string,
    fullWidth?: boolean,
}) {
    return (
        <div className={cn("w-full flex flex-col", className)}>
            <div
                className={cn(
                    "mx-auto flex-1 w-full grid gap-4 p-2 lg:p-4",
                    "grid-cols-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-8",
                    !fullWidth && "max-w-[1600px]",
                    gridClassName
                )}
            >
                {children}
            </div>
        </div>
    );
}