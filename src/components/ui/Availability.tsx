import { site, type AvailabilityStatus } from "@/content/site";
import { cn } from "@/lib/utils";

const tone: Record<AvailabilityStatus, string> = {
  available: "bg-teal",
  selective: "bg-amber-400",
  unavailable: "bg-zinc-500",
};

export function Availability({ className }: { className?: string }) {
  const { status, label } = site.availability;
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-3 pr-4 text-[0.72rem] font-medium tracking-[0.06em] text-fg/90 backdrop-blur-sm",
        className,
      )}
    >
      <span className="relative flex size-2">
        {status !== "unavailable" && (
          <span aria-hidden className={cn("animate-pulse-ring absolute inset-0 rounded-full", tone[status])} />
        )}
        <span className={cn("relative size-2 rounded-full", tone[status])} />
      </span>
      <span className="sr-only">Availability: </span>
      {label}
    </p>
  );
}
