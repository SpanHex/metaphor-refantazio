import type { Metadata, Viewport } from "next";
import { Caladea, Cinzel, Gloock, Noto_Sans_JP } from "next/font/google";
import "lenis/dist/lenis.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/ui.css";
import "@/styles/chapters.css";
import "@/styles/chapters-2.css";
import "@/styles/end.css";

/*
 * Typography. Juana Black and Frontage Bold are commercial faces and Cambria may not be
 * self-hosted, so the open fallbacks below are loaded (self-hosted by next/font at build time)
 * and the licensed names are declared via local() in tokens.css. See FONTS.md.
 */
const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--ff-gloock", display: "swap", adjustFontFallback: true });
const caladea = Caladea({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--ff-caladea", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--ff-cinzel", display: "swap" });
const notoJp = Noto_Sans_JP({ weight: ["400", "700"], variable: "--ff-notojp", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "METAPHOR: RE:FANTAZIO — The Royal Tournament · A Chronicle of Euchronia",
  description:
    "An illustrated, scroll-driven fan chronicle of Euchronia. A non-commercial tribute to METAPHOR: ReFantazio by ATLUS.",
  openGraph: {
    title: "METAPHOR: RE:FANTAZIO — A Chronicle of Euchronia",
    description: "A KINGDOM. A PROPHECY. A JOURNEY.",
    images: ["/assets/images/hero/colossus-crown.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101A2C",
  width: "device-width",
  initialScale: 1,
};

const licensed = process.env.NEXT_PUBLIC_LICENSED_FONTS === "1";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${caladea.variable} ${cinzel.variable} ${notoJp.variable}`}>
      <head>
        <link rel="preload" as="image" href="/assets/images/hero/colossus-crown.webp" type="image/webp" fetchPriority="high" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        {licensed ? <link rel="stylesheet" href="/fonts/licensed/licensed.css" /> : null}
      </head>
      <body className="is-loading">{children}</body>
    </html>
  );
}
