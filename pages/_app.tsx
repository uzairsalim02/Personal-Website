import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} flex min-h-screen flex-col font-sans`}>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Component {...pageProps} />
      </main>
      <SiteFooter />
    </div>
  );
}
