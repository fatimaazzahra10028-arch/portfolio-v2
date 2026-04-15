// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  // Title yang lebih "menjual" untuk rekruter
  title: "Azzahra Fatima | Full-Stack Wizard & ElysiaJS Specialist", 
  description:
    "Full-Stack Developer transforming complex problems into elegant, high-performance web applications using Modern Tech Stacks.",
  // Menambahkan link favicon secara eksplisit
  icons: {
    icon: "/favicon.ico", 
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png", // Opsional, jika kamu punya
  },
  // Metadata tambahan agar link portofolio kamu terlihat bagus saat dibagikan di media sosial
  openGraph: {
    title: "Azzahra Fatima Portfolio",
    description: "Building Digital Masterpieces with React and ElysiaJS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // "scroll-smooth" sudah benar agar navigasi tombol "View Works" tidak patah-patah
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased text-slate-900`}>
        {children}
      </body>
    </html>
  );
}