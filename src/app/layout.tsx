import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Muhammad Awais Latif — Portfolio",
    template: "%s | Muhammad Awais Latif",
  },
  description:
    "Flagship portfolio of Muhammad Awais Latif — engineered with Next.js, TypeScript, and Tailwind CSS.",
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
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
