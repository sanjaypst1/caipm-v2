import { cn } from "@/lib/cn";

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne",
        variant === "primary" &&
          "bg-gradient-to-r from-cpm to-caipm text-white hover:brightness-105",
        variant === "secondary" &&
          "border border-cpm/25 bg-white/90 text-cpm-deep hover:border-caipm/40 hover:bg-mint-wash/60",
        variant === "ghost" && "text-mist hover:text-ivory",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
