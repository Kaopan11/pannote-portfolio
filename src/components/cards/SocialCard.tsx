import type { Social } from "@/types";

type Props = {
  social: Social;
};

// Read @name from a profile url.
function handleOf(url: string) {
  const at = url.lastIndexOf("@");
  if (at === -1) {
    return url;
  }
  return url.slice(at).split("/")[0].split("?")[0];
}

// Pick the short line and the link words for the two content profiles.
function contentCopy(name: string) {
  if (name === "YouTube") {
    return { text: "คลิปและความรู้จาก PanNote", link: "ดูช่อง YouTube" };
  }
  if (name === "TikTok") {
    return { text: "คลิปสั้นจาก PanNote", link: "ดูที่ TikTok" };
  }
  return { text: "", link: name };
}

// Show one content profile and a link to it.
export function SocialCard({ social }: Props) {
  // Read the handle and the words for this profile.
  const handle = handleOf(social.url);
  const copy = contentCopy(social.name);

  return (
    <article className="flex w-147 shrink-0 flex-col gap-2 rounded-2xl border border-border bg-card p-5">
      <p className="text-xs font-medium text-sky">{social.name}</p>
      <h3 className="text-base font-semibold text-text">{handle}</h3>
      <p className="text-sm text-muted">{copy.text}</p>
      <a
        href={social.url}
        target="_blank"
        rel="noreferrer"
        className="mt-auto text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {copy.link}
      </a>
    </article>
  );
}
