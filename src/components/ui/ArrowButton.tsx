import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  direction: "left" | "right";
  label: string;
  disabled?: boolean;
};

// Draw one carousel arrow. It does not scroll yet.
export function ArrowButton({ direction, label, disabled }: Props) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border text-text disabled:cursor-default disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Icon aria-hidden="true" size={16} />
    </button>
  );
}
