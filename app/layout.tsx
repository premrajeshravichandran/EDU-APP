import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "EDU APP",
  description: "Course + Placement System for Students",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-black text-black dark:text-white`}>
        <header className="flex justify-between items-center p-4 shadow-md dark:shadow-white/10">
          <h1 className="text-xl font-bold">🎓 EDU APP</h1>
          <ThemeToggle />
        </header>
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}
