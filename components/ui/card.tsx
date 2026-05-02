import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "bg-white rounded-[24px] shadow-sm p-6 border border-gray-50",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
