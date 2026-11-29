type Props = {
  active?: boolean;
  label: string;
};

// Draw one carousel dot. It does not scroll yet.
export function CarouselDot({ active = false, label }: Props) {
  const size = active ? "w-6 bg-primary" : "w-2 bg-border";

  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "true" : undefined}
      className={`h-2 cursor-pointer rounded-full ${size} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    />
  );
}
