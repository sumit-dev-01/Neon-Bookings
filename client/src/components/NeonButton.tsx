import React from "react";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
}

export function NeonButton({ 
  className, 
  variant = "primary", 
  size = "md", 
  glow = true,
  children, 
  disabled,
  ...props 
}: NeonButtonProps) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 border-transparent",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-transparent",
    outline: "bg-transparent border-primary/50 text-primary hover:bg-primary/10 hover:border-primary",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center rounded-lg font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2",
        variants[variant],
        sizes[size],
        glow && !disabled && variant === 'primary' && "shadow-[0_0_20px_-5px_hsla(var(--primary),0.5)] hover:shadow-[0_0_30px_-5px_hsla(var(--primary),0.7)] hover:-translate-y-1 active:translate-y-0 active:shadow-none",
        glow && !disabled && variant === 'outline' && "hover:shadow-[0_0_15px_-5px_hsla(var(--primary),0.4)]",
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
