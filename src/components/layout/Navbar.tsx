import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#notes", label: "Notes" },
  { href: "#products", label: "Products" },
  { href: "#content", label: "Content" },
  { href: "#contact", label: "Contact" },
];

// Show the site name, section links, and the theme button.
export function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-page">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-primary">
          {/* unoptimized keeps the same image address on the server and in the browser. */}
          <Image
            src="/images/logo/pan-note-logo.jpg"
            alt="โลโก้ PanNote"
            width={32}
            height={32}
            unoptimized
            className="size-8 rounded-full"
          />
          PanNote
        </a>
        <div className="flex flex-wrap items-center gap-4">
          <nav aria-label="On this page" className="flex flex-wrap gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
