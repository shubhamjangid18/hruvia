import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HRuvia - All-in-One HR & Project Management Platform",
  description: "Enhance team performance with our modern HR and project management solution. Manage payroll, hiring, and onboarding in one unified interface.",
  keywords: ["HR", "Project Management", "SaaS", "Dashboard", "Payroll", "Hiring", "Next.js", "Tailwind CSS"],
  authors: [{ name: "HRuvia Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hruvia.com",
    title: "HRuvia - Future of Work",
    description: "The all-in-one platform for modern HR and project teams.",
    siteName: "HRuvia",
  },
  twitter: {
    card: "summary_large_image",
    title: "HRuvia - All-in-One HR Platform",
    description: "Streamline your workflow with HRuvia.",
    creator: "@hruvia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
      >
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
