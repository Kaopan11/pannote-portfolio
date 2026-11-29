type Props = {
  active?: boolean;
  label: string;
  onClick?: () => void;
};

// Draw one carousel dot and run the scroll action from the parent.
export function CarouselDot({ active = false, label, onClick }: Props) {
  const size = active ? "w-6 bg-primary" : "w-2 bg-border";

  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "true" : undefined}
      onClick={onClick}
      className={`h-2 cursor-pointer rounded-full ${size} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    />
  );
}
