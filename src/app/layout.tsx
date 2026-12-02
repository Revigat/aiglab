import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { JetBrains_Mono, Michroma, Spline_Sans, Teko } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { basePath } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const teko = Teko({
  variable: "--font-teko",
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

const michroma = Michroma({
  variable: "--font-michroma",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const spline = Spline_Sans({
  variable: "--font-spline",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Governança de IA com evidências técnicas`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name}: Governança de IA com evidências técnicas`,
    description: site.description,
    images: [{ url: `${site.url}/opengraph-image`, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: Governança de IA`,
    description: site.description,
    images: [`${site.url}/opengraph-image`],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: `${site.url}/` },
  // icon.png e apple-icon.png em src/app são servidos automaticamente pelo Next
};

export const viewport: Viewport = {
  themeColor: "#05080f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${teko.variable} ${michroma.variable} ${spline.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      {/* suppressHydrationWarning: extensões e navegadores embutidos injetam atributos no <body> antes do React carregar */}
      <body className="font-body flex min-h-full flex-col bg-bg text-fg" suppressHydrationWarning>
        <Script id="intro-flag" strategy="beforeInteractive">{`
          (function () {
            document.documentElement.classList.add("js");
            try {
              var base = ${JSON.stringify(basePath)};
              var path = location.pathname.replace(/\\/+$/, "") || "/";
              var home = path === (base || "/");
              var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
              var seen = sessionStorage.getItem("aig-intro") === "1";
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
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#04121c]"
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
