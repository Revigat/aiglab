import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/config/site";
import { basePath } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const newsreader = localFont({
  src: [
    {
      path: "../fonts/newsreader/newsreader-latin-normal.woff2",
      // Faixa completa do eixo wght do arquivo: o hero anima de 200 a 800.
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../fonts/newsreader/newsreader-latin-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: "../fonts/inter/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 700",
  adjustFontFallback: "Arial",
});

const jetbrains = localFont({
  src: "../fonts/jetbrains-mono/jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "400 600",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  // Origem sem subpath: o basePath (/polaris) é aplicado uma vez nos assets
  // (evita URLs duplicadas tipo /polaris/polaris/opengraph-image).
  metadataBase: new URL("https://revigat.github.io"),
  title: {
    default: `${site.name}: Governança de IA com evidências técnicas`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [
    { name: site.legalName, url: site.url },
    { name: "Filippe Revigat", url: "https://revigat.github.io/" },
  ],
  creator: site.legalName,
  // URLs absolutas (já incluem /polaris) — não passam de novo pelo basePath.
  icons: {
    icon: [
      { url: `${site.url}/favicon.ico`, sizes: "any" },
      { url: `${site.url}/brand/polaris-icone-32.png`, sizes: "32x32", type: "image/png" },
      { url: `${site.url}/icon.png`, type: "image/png" },
      { url: `${site.url}/brand/polaris-icone-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${site.url}/brand/polaris-icone-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: `${site.url}/apple-icon.png`, sizes: "180x180", type: "image/png" },
      { url: `${site.url}/brand/polaris-icone-180.png`, sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name}: Governança de IA com evidências técnicas`,
    description: site.description,
    images: [
      {
        url: `${site.url}/brand/polaris-og-1200x630.png`,
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: Governança de IA`,
    description: site.description,
    images: [`${site.url}/brand/polaris-og-1200x630.png`],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: `${site.url}/` },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      <body className="font-body flex min-h-full flex-col bg-bg text-fg" suppressHydrationWarning>
        <Script id="intro-flag" strategy="beforeInteractive">{`
          (function () {
            document.documentElement.classList.add("js");
            try {
              var base = ${JSON.stringify(basePath)};
              var path = location.pathname.replace(/\\/+$/, "") || "/";
              var home = path === (base || "/");
              var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
              var seen = sessionStorage.getItem("polaris-intro") === "1";
              if (home && !reduce && !seen) {
                document.documentElement.classList.add("intro-pending");
                setTimeout(function () {
                  document.documentElement.classList.remove("intro-pending");
                }, 4000);
              }
            } catch (e) {}
          })();
        `}</Script>
        <MotionRoot />
        <ScrollEffects />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
