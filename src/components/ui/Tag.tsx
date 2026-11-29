type Props = {
  children: string;
};

// Show a short label, such as a card category.
export function Tag({ children }: Props) {
  return (
    <span className="inline-flex rounded-full bg-tint px-2 py-0.5 text-xs font-medium text-sky">
      {children}
    </span>
  );
}
