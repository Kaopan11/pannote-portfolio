import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Load the Thai font and expose it as a CSS variable for globals.css.
const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const url = siteUrl();
const title = "PanNote | Peerawat Kaewchay";
const description =
  "พอร์ตโฟลิโอของ Peerawat Kaewchay รวมผลงาน โน้ต โปรดักต์ และช่องทางติดต่อของ PanNote";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  icons: { icon: "/images/logo/pan-note-logo.jpg" },
  openGraph: {
    title,
    description,
    url,
    siteName: "PanNote",
    locale: "th_TH",
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "PanNote" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.png"],
  },
};

// Wrap every page with the font and the theme provider.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning lets next-themes set class "dark" on the client.
    <html
      lang="th"
      suppressHydrationWarning
      className={`${ibmPlexSansThai.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden font-sans">
        {/* attribute="class" matches the .dark block in globals.css. */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
