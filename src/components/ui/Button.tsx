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
        "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caipm",
        variant === "primary" &&
          "bg-gradient-to-r from-cpm to-caipm text-ink-deep hover:brightness-110",
        variant === "secondary" &&
          "border border-line bg-white/5 text-ivory hover:border-caipm/40 hover:bg-white/10",
        variant === "ghost" && "text-mist hover:text-ivory",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
