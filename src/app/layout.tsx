import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Muhammad Awais Latif — Portfolio",
    template: "%s | Muhammad Awais Latif",
  },
  description:
    "Flagship portfolio of Muhammad Awais Latif — Senior Frontend Engineer & Full-Stack AI-Assisted Web Developer.",
  authors: [{ name: "Muhammad Awais Latif" }],
  creator: "Muhammad Awais Latif",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground selection:bg-os-accent-soft selection:text-foreground flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
