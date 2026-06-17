import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarProvider } from "@/context/SidebarContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ai-Chatbot",
    template: "%s | Chatbot",
  },
  description: "A simple chatbot built with Next.js and OpenAI's GPT-3.5 API.",
  keywords: [
    "chatbot",
    "next.js",
    "openai",
    "gpt-3.5",
  ],
  authors: [{ name: "Avinash Ranjan", url: "https://yourwebsite.com" }],
  creator: "Avinash Ranjan || Kishan Kumar",
  publisher: "Your Company",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SidebarProvider>
          {children}
        </SidebarProvider>
      </body>
    </html>
  );
}
