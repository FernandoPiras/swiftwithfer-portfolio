import { cn } from "@/lib/utils";

/**
 * Discrete social-proof pill beside the Pet Lovers Club CTA.
 * Parent must already apply the >30 visibility rule (pass null → render nothing).
 */
export function PetLoversClubSocialProof({
  label,
  className,
}: {
  label: string | null | undefined;
  className?: string;
}) {
  if (!label) return null;

  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-full border border-glass-border/50 bg-background/45 px-3 py-1.5 text-[0.6875rem] font-medium tracking-[-0.01em] text-muted/85",
        className,
      )}
    >
      <span className="truncate">{label}</span>
    </span>
  );
}
