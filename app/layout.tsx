import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Instrument_Serif, Manrope } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const description =
  "Senior Software Engineer building scalable SaaS platforms, backend systems, and AI-powered applications.";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description,
  metadataBase: new URL("https://thenmozhi.dev"),
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description,
    url: "https://thenmozhi.dev",
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description,
  },
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
  } catch {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${sans.variable} ${display.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#home">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
