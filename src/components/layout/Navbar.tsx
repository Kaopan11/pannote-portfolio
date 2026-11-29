"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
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
  // Keep the mobile menu closed until the button is pressed.
  const [open, setOpen] = useState(false);

  // Open or close the link list on a small screen.
  function toggleMenu() {
    setOpen((current) => !current);
  }

  // Close the menu after a section link is chosen.
  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-page">
      <Container className="flex items-center justify-between gap-4 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-primary">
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
        <div className="flex items-center gap-2">
          {/* On a wide screen the links sit beside the theme button. */}
          <nav aria-label="On this page" className="hidden gap-4 md:flex">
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
          {/* On a small screen this button shows the links. */}
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-lg text-text md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-expanded={open}
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            onClick={toggleMenu}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </Container>
      {/* The open list stays under the bar and does not widen the page. */}
      {open ? (
        <nav aria-label="On this page" className="flex flex-col gap-3 px-6 pb-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-sm text-text hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
