import { socials } from "@/data/socials";
import { Container } from "@/components/ui/Container";

// Read one contact url by its name in socials.ts.
function contactUrl(name: string) {
  // Find the matching profile.
  const found = socials.find((item) => item.name === name);
  if (!found) {
    return "";
  }
  return found.url;
}

// Show the email and LinkedIn invite on a blue block.
export function Contact() {
  // Read the two contact links.
  const email = contactUrl("Email");
  const linkedIn = contactUrl("LinkedIn");

  return (
    <section id="contact" className="scroll-mt-24 bg-section py-16">
      <Container>
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-on-primary">
          <p className="text-xs font-medium tracking-wide">CONTACT</p>
          <h2 className="mt-2 text-2xl font-semibold">มาคุยกันได้เลย</h2>
          <p className="mt-2 text-sm">
            มีคำถาม Full-Stack / Data — ยินดีคุยแลกเปลี่ยนกัน
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {/* Email stays on this tab. */}
            <a
              href={email}
              className="contact-button inline-flex max-w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-medium break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary"
            >
              {email.replace("mailto:", "")}
            </a>
            {/* LinkedIn is another site, so it opens in a new tab. */}
            <a
              href={linkedIn}
              target="_blank"
              rel="noreferrer"
              className="contact-button inline-flex max-w-full items-center justify-center rounded-lg px-4 py-2 text-sm font-medium break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary"
            >
              {linkedIn.replace("https://www.", "")}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
