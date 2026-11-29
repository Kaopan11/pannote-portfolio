import { ArrowUpRight } from "lucide-react";
import type { NoteLink } from "@/types";

type Props = {
  note: NoteLink;
};

// Show one note the way the desktop frame does: source, title, summary, then a link.
export function LinkCard({ note }: Props) {
  return (
    <article className="flex w-[384px] shrink-0 flex-col gap-3 rounded-2xl border border-border bg-card p-5">
      {/* Show where the note is published. */}
      <p className="text-xs font-medium text-sky">{note.source}</p>
      {/* Show the title and keep the description to two lines. */}
      <h3 className="text-base font-semibold text-text">{note.name}</h3>
      <p className="line-clamp-2 text-sm text-muted">{note.description}</p>
      {/* Open the full note. */}
      <a
        href={note.url}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        อ่านต่อ
        <ArrowUpRight aria-hidden="true" size={16} />
      </a>
    </article>
  );
}
