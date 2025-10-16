import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "UltraDashboard - Soluções de Software para Empresas",
  description:
    "Dashboard avançado para monitoramento e análise de sistemas empresariais",
  keywords: [
    "dashboard",
    "métricas",
    "monitoramento",
    "análise",
    "software empresarial",
  ],
  authors: [{ name: "Guillermo" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
