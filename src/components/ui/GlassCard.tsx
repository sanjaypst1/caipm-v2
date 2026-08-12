import { cn } from "@/lib/cn";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-surface p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl",
        hover &&
          "transition-[border-color,background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-caipm/35 hover:bg-surface-strong hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
