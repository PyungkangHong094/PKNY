import * as React from "react";
import { cn } from "@/lib/utils";
// import { Slot } from "@radix-ui/react-slot"; // Unused in this simple version

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost" | "link";
    size?: "default" | "sm" | "lg" | "icon";
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {

        // Simple implementation without radix-slot for now to save install steps, unless necessary.
        // The prompt requested standard button details.

        const Comp = "button";

        return (
            <Comp
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    {
                        "bg-[#FFB7C5] text-white hover:bg-[#FFB7C5]/90": variant === "default", // Primary Pastel Pink
                        "border border-input bg-background hover:bg-accent hover:text-accent-foreground": variant === "outline",
                        "hover:bg-accent hover:text-accent-foreground": variant === "ghost",
                        "text-primary underline-offset-4 hover:underline": variant === "link",
                        "h-11 px-6": size === "default", // Min touch target > 44px
                        "h-9 px-3": size === "sm",
                        "h-14 px-8 text-lg": size === "lg",
                        "h-11 w-11": size === "icon",
                    },
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
