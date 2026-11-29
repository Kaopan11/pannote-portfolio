// Show one color so we can check the token in the browser.
function TokenSwatch({ name, className }: { name: string; className: string }) {
  return (
    <div className={`rounded-lg border border-border p-4 ${className}`}>
      <p className="text-sm">{name}</p>
    </div>
  );
}

// Render a short page that uses the theme color tokens.
export default function Home() {
  return (
    <main id="top" className="bg-page text-text mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <h1 className="text-2xl font-semibold">ทดสอบสี</h1>
      <p className="text-muted">สลับธีมของเครื่อง แล้วดูว่าพื้นหลังกับตัวอักษรเปลี่ยนตาม</p>
      <section className="bg-section grid gap-3 rounded-lg p-4 sm:grid-cols-2">
        <TokenSwatch name="bg-page" className="bg-page text-text" />
        <TokenSwatch name="bg-section" className="bg-section text-text" />
        <TokenSwatch name="bg-card" className="bg-card text-text" />
        <TokenSwatch name="bg-tint" className="bg-tint text-text" />
        <TokenSwatch name="bg-primary" className="bg-primary text-on-primary" />
        <TokenSwatch name="bg-sky" className="bg-sky text-on-primary" />
        <TokenSwatch name="bg-footer" className="bg-footer text-on-primary" />
        <TokenSwatch name="text-muted" className="bg-card text-muted" />
      </section>
      <section id="projects" className="scroll-mt-24">
        <h2 className="text-xl font-semibold">ผลงาน</h2>
      </section>
      <section id="notes" className="scroll-mt-24">
        <h2 className="text-xl font-semibold">โน้ต</h2>
      </section>
      <section id="products" className="scroll-mt-24">
        <h2 className="text-xl font-semibold">ของดี</h2>
      </section>
      <section id="content" className="scroll-mt-24">
        <h2 className="text-xl font-semibold">คอนเทนต์</h2>
      </section>
      <section id="contact" className="scroll-mt-24">
        <h2 className="text-xl font-semibold">ติดต่อ</h2>
      </section>
    </main>
  );
}
