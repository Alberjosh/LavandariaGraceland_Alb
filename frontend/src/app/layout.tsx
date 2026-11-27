import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
//import Header from "@/components/Header/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  //weight: ["100", "200", "300", "400", "500", "600", "800"],
});


export const metadata: Metadata = {
  title: "Graceland Lavandaria | Gestão",
  description: "Sistema de gestão de pedidos, serviços e pagamentos da Graceland Lavandaria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className={cn("min-h-screen bg-background font-sans antialiased", geistSans.className)}>
     
        {children}
      </body>
    </html>
  );
}
