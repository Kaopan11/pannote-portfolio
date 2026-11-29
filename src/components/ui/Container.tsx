import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

// Center page content and keep it within the desktop frame width.
export function Container({ children, className }: Props) {
  // Join the optional class so callers can add flex or padding.
  const classes = ["mx-auto w-full max-w-[1200px] px-6", className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes}>{children}</div>;
}
