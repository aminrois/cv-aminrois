import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amin Rois — Full-Stack Developer & Technical Lead",
  description:
    "Full-Stack Developer & Technical Lead specializing in Web Applications, Business Information Systems (POS, ERP, LMS), and Linux & Cloudflare Hybrid Infrastructure.",
  keywords: [
    "Amin Rois",
    "Full-Stack Developer",
    "Technical Lead",
    "Next.js",
    "React",
    "PostgreSQL",
    "Linux Server",
    "Cloudflare",
    "POS ERP Indonesia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-white font-sans text-slate-900 transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
