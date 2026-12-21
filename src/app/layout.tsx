import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ThemeProvider from "@/components/ThemeProvider";
import FeedbackWidget from "@/components/FeedbackWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/Inengs/vitals"),
  title: "Vitals Documentation",
  description: "Documentation for Vitals, a developer environment checker.",
  openGraph: {
    title: "Vitals Documentation",
    description: "Documentation for Vitals, a developer environment checker.",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vitals Documentation",
    description: "Documentation for Vitals, a developer environment checker.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#f8fafb" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#090b0d" media="(prefers-color-scheme: dark)" />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
          <FeedbackWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
