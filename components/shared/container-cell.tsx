import React from "react"
import { cn } from "cn"

export default function ContainerCell({
    children,
    className,
}: {
    children?: React.ReactNode,
    className?: string,
}) {
    return (
        <div className={cn(" border-red-500", className)}>
            {children}
        </div>
    );
}