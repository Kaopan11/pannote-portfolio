import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  direction: "left" | "right";
  label: string;
  disabled?: boolean;
  onClick?: () => void;
};

// Draw one carousel arrow and run the scroll action from the parent.
export function ArrowButton({ direction, label, disabled, onClick }: Props) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border text-text disabled:cursor-default disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Icon aria-hidden="true" size={16} />
    </button>
  );
}
