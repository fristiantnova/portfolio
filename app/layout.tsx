import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme-provider";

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
    default: "Fristiant Nova | Web & App Developer",
    template: "%s | Fristiant Nova",
  },
  description: "Portfolio Fristiant Nova, seorang Software Engineer yang berfokus membangun digital experience yang luar biasa melalui website dan aplikasi mobile.",
  keywords: ["Web Developer", "App Developer", "Frontend Engineer", "React", "Next.js", "Flutter", "Portfolio"],
  authors: [{ name: "Fristiant Nova" }],
  creator: "Fristiant Nova",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://novadev.test",
    title: "Fristiant Nova | Web & App Developer",
    description: "Portfolio profesional Fristiant Nova - Web & App Developer",
    siteName: "Fristiant Nova Portfolio",
    images: [
      {
        url: "/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fristiant Nova Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fristiant Nova | Web & App Developer",
    description: "Membangun digital experience yang luar biasa",
    images: ["/assets/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-white dark:bg-neutral-950 transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
