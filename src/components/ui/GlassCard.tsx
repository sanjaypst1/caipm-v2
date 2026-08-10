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
        "rounded-2xl border border-line bg-surface p-6 shadow-[0_10px_30px_rgba(20,32,41,0.05)] backdrop-blur-md",
        hover &&
          "transition-[border-color,background-color,box-shadow,transform] duration-300 hover:border-champagne/40 hover:bg-surface-strong hover:shadow-[0_14px_36px_rgba(20,32,41,0.08)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
