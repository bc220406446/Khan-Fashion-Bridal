import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "burgundy" | "gold" | "outline" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-obsidian hover:bg-gold-light border border-gold",
  burgundy:
    "bg-burgundy text-ivory hover:bg-burgundy-deep border border-gold/30 hover:border-gold",
  gold:
    "bg-gold text-obsidian hover:bg-gold-light border border-gold shadow-[0_0_24px_-6px_rgba(212,175,106,0.45)]",
  outline:
    "bg-transparent text-ivory border border-gold/40 hover:border-gold hover:bg-gold/10",
  "outline-light":
    "bg-transparent text-ivory border border-ivory/40 hover:border-gold hover:text-gold-light hover:bg-obsidian/40",
  ghost:
    "bg-transparent text-ivory hover:text-gold border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[11px] tracking-[0.2em]",
  md: "px-6 py-3 text-xs tracking-[0.22em]",
  lg: "px-8 py-4 text-xs tracking-[0.24em]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2.5 uppercase font-medium transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:opacity-50 disabled:pointer-events-none";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: LinkButtonProps) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
