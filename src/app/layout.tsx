import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { DeviceProvider } from "@/providers/DeviceProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rishikesh Gopal — AI, Computer Vision & Full-Stack Portfolio",
  description:
    "Portfolio of Rishikesh Gopal, Computer Science undergraduate at IIIT Vadodara specializing in Artificial Intelligence, Computer Vision, Remote Sensing, and Resilient Full-Stack Systems.",
  keywords: [
    "Rishikesh Gopal",
    "Computer Vision",
    "Artificial Intelligence",
    "Remote Sensing",
    "Deep Learning",
    "Full-Stack Developer",
    "IIIT Vadodara",
    "ICVGIP 2025",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-blue-500/30 selection:text-blue-200">
        <ThemeProvider>
          <DeviceProvider>{children}</DeviceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
