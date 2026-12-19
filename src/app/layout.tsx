import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "UNA | inglês online",
  description:
    "Destrave seu inglês no seu ritmo na UNA inglês online, por Bruna Tioma. Aulas 100% ao vivo e personalizadas para conversação, carreira, viagens e exames.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolageGrotesque.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#1F1D1A] font-sans selection:bg-[#F9EBE7] selection:text-[#1F1D1A]">
        {children}
      </body>
    </html>
  );
}
