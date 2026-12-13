import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#178499] focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 disabled:active:scale-100",
  {
    variants: {
      variant: {
        default: "bg-[#178499] text-white shadow-md shadow-[#178499]/20 hover:-translate-y-0.5 hover:bg-[#126C7D] hover:text-white hover:shadow-lg hover:shadow-[#178499]/25 active:translate-y-0 active:bg-[#0F5B69] active:shadow-sm",
        outline: "border border-[#BFC8CC] bg-white text-[#292F33] shadow-sm hover:-translate-y-0.5 hover:border-[#178499] hover:bg-[#178499] hover:text-white hover:shadow-md hover:shadow-[#178499]/15 active:translate-y-0 active:bg-[#126C7D] active:text-white",
        ghost: "text-[#505A60] hover:-translate-y-0.5 hover:bg-[#178499]/10 hover:text-[#126C7D] active:translate-y-0 active:bg-[#178499]/20",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
