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
        "rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md",
        hover &&
          "transition-[border-color,background-color,transform] duration-300 hover:border-champagne/35 hover:bg-white/[0.05]",
        className,
      )}
    >
      {children}
    </div>
  );
}
