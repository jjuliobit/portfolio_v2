import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import { CustomCursor } from "@/components/cyber-background";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Julio Rocha | QA · AI · Full Stack",
  description: "Portfólio de Julio Rocha — QA Tester, AI Solutions Architect e Full Stack Developer.",
  keywords: ["QA", "AI Agents", "n8n", "MCP", "Full Stack", "Next.js", "OpenSpec"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${orbitron.variable}`}>
        <LanguageProvider>
          {children}
          <CustomCursor />
        </LanguageProvider>
      </body>
    </html>
  );
}
