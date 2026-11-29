import Image from "next/image";
import type { Project } from "@/types";
import { Tag } from "@/components/ui/Tag";

type Props = {
  project: Project;
};

// Tell the two repos apart. The first matching word in the url decides the label.
function repoSide(url: string) {
  // A client or frontend repo is the Frontend button.
  if (url.includes("frontend") || url.includes("client")) {
    return "Frontend";
  }
  // A server or backend repo is the Backend button.
  if (url.includes("backend") || url.includes("server")) {
    return "Backend";
  }
  return "GitHub";
}

// Show one project the way the desktop frame does: cover, copy, tags, then links.
export function ProjectCard({ project }: Props) {
  return (
    <article className="flex w-70.5 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card">
      {/* Show the cover across the top of the card. */}
      <Image
        src={project.coverImage}
        alt={project.name}
        width={282}
        height={148}
        unoptimized
        className="h-36 w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Show the name and the full description. */}
        <h3 className="text-base font-semibold text-text">{project.name}</h3>
        <p className="text-sm text-muted">{project.description}</p>
        {/* Show one tag for each technology. */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        {/* Keep GitHub and the live link on one row at the bottom. */}
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {project.githubUrls.map((url) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {repoSide(url)}
            </a>
          ))}
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-on-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            เปิดดู
          </a>
        </div>
      </div>
    </article>
  );
}
