import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export default function Logo() {
    return (
        <div className="w-full h-fit flex gap-3 items-center">
            <Avatar className="grayscale size-12">
                <AvatarImage
                src="https://github.com/shadcn.png"
                alt="@shadcn"
            />
            <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="h-fit flex flex-col gap-2 justify-between">
                <h1 className="text-xl leading-none uppercase font-bold">LUCAS DOAN</h1>
                <h2 className="text-xs leading-none uppercase">Web Designer & Deverloper</h2>
            </div>
        </div>
    );
}