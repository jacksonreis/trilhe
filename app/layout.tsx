import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/averia-serif-libre/400.css";
import "@fontsource/averia-serif-libre/700.css";
import "./globals.css";


export const metadata: Metadata = {
  title: "Trilhe — tecnologia em 5 minutos por dia",
  description: "Aprenda lógica, Python e HTML com desafios curtos e práticos.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4f4f5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
