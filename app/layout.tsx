import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RDF Monitoring System",
  description: "Rotary Drum Filter Monitoring System - IoT Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} flex min-h-screen bg-slate-50`}>
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
          {children}
        </main>
      </body>
    </html>
  );
}
