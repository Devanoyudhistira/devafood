import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import * as motion from "motion/react-client"
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const jakarta = Plus_Jakarta_Sans({})

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={cn("font-sans h-full overflow-hidden", inter.variable)}
    >
      <body className={`${jakarta.className} h-full overflow-x-hidden bg-orange-50/50`}>
        {children}
      </body>
    </html>
  );
}