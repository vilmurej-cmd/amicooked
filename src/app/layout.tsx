import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AM I COOKED? — AI Life Roast",
  description: "Upload anything from your life. AI decides if you're cooked. Get your Cooked Score and share the damage.",
  openGraph: {
    title: "AM I COOKED? — AI Life Roast",
    description: "Upload anything from your life. AI decides if you're cooked.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#F8FAFC] font-sans">
        {children}
      </body>
    </html>
  );
}
