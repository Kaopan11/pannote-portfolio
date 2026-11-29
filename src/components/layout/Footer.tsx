import { Container } from "@/components/ui/Container";

const links = [
  { href: "https://github.com/Kaopan11", label: "GitHub" },
  { href: "https://www.youtube.com/@pannote_kp", label: "YouTube" },
  { href: "https://www.tiktok.com/@pannote_kp", label: "TikTok" },
  {
    href: "https://app.notion.com/p/All-My-Projects-20a3b2e9058f80aa86fde95ff9e5a5cb?source=copy_link",
    label: "Notion",
  },
  { href: "https://kaopankokpop11.wordpress.com/", label: "Blog" },
];

// Show the copyright line and the outside links.
export function Footer() {
  return (
    <footer className="mt-auto bg-footer text-on-primary">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-8">
        <p className="text-sm">© 2026 PanNote</p>
        <nav aria-label="ลิงก์ภายนอก" className="flex flex-wrap gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-on-primary hover:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
