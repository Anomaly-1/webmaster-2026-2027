import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lesson Menu | Neura",
  description: "Explore AI fundamentals, practical tools, and responsible AI use with Neura.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("neura:theme");
            if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
        {children}
      </body>
    </html>
  );
}
