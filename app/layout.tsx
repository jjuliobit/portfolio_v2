import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import { CustomCursor } from "@/components/cyber-background";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Julio Rispoli | QA Tester Pleno e Desenvolvedor Full Stack",
  description: "Portfólio profissional de QA Tester Pleno, com experiência em testes de software, API REST, homologação, automação assistida por IA e desenvolvimento Full Stack.",
  keywords: ["QA Tester", "Testes de Software", "API REST", "Automação de Testes", "Full Stack Developer", "Quality Assurance", "Julio Rispoli"],
  openGraph: {
    title: "Julio Rispoli | QA Tester Pleno e Desenvolvedor Full Stack",
    description: "Portfólio profissional de QA Tester Pleno, com experiência em testes de software, API REST, homologação, automação assistida por IA e desenvolvimento Full Stack.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Julio Rispoli | QA Tester Pleno e Desenvolvedor Full Stack",
    description: "Portfólio profissional de QA Tester Pleno, com experiência em testes de software, API REST, homologação, automação assistida por IA e desenvolvimento Full Stack.",
  },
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
