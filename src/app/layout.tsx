import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { Nunito } from "next/font/google";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Portions Restaurant | Kyanja, Kampala | Generous Portions, Poolside Moments",
  description: "Cozy family restaurant in Kyanja with outdoor dining & spacious pool area for large hosting. Perfect for families, friends, and celebrations.",
  keywords: "restaurant, Kampala, Kyanja, family restaurant, pool dining, Ugandan food",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}