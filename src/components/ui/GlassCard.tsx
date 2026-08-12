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
        "rounded-2xl border border-line bg-surface p-6 shadow-[0_10px_28px_rgba(26,43,60,0.06)] backdrop-blur-md",
        hover &&
          "transition-[border-color,background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-caipm/35 hover:bg-surface-strong hover:shadow-[0_14px_34px_rgba(26,43,60,0.1)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
