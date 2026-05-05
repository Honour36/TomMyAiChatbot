import type { Metadata } from "next";
import { Montserrat, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MyRuntimeProvider } from "@/components/assistant-ui-provider";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TomChatbot — Your AI Assistant",
  description: "A premium Claude-inspired AI chatbot experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${geistMono.variable} dark`}
      style={{ height: "100%", overflow: "hidden", background: "#1a1a1a" }}
    >
      <body
        style={{
          height: "100%",
          overflow: "hidden",
          margin: 0,
          padding: 0,
          background: "#1a1a1a",
          color: "#e8e8e8",
          fontFamily: "var(--font-montserrat, 'Montserrat', sans-serif)",
        }}
      >
        <TooltipProvider>
          <MyRuntimeProvider>{children}</MyRuntimeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
