import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  disabled?: boolean;
};

// Paint the shared button shape for both links and buttons.
function buttonClass(variant: "primary" | "secondary", disabled?: boolean) {
  const look =
    variant === "primary"
      ? "bg-primary text-on-primary"
      : "border border-border bg-card text-text";
  const state = disabled ? "pointer-events-none opacity-50" : "";

  return `inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${look} ${state}`;
}

// Render a link when href is set, otherwise a button.
export function Button({ children, variant = "primary", href, disabled }: Props) {
  const className = buttonClass(variant, disabled);

  if (href) {
    // Outside sites open in a new tab. Page anchors stay here.
    const outside = href.startsWith("http");
    return (
      <a
        href={href}
        className={className}
        aria-disabled={disabled}
        target={outside ? "_blank" : undefined}
        rel={outside ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} disabled={disabled}>
      {children}
    </button>
  );
}
