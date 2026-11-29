import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

// Show the section title and an optional slot on the right.
export function SectionHeader({ eyebrow, title, subtitle, children }: Props) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        {eyebrow ? <p className="text-xs font-medium tracking-wide text-sky">{eyebrow}</p> : null}
        <h2 className="text-2xl font-semibold text-text">{title}</h2>
        {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
      </div>
      {children}
    </div>
  );
}
