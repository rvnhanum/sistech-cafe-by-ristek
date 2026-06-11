import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"] 
});

export const metadata = {
  title: "Sistech Cafe",
  description: "Local Coffee brewed by Extraordinary Women in Indonesia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* 3. Menerapkan font Poppins ke seluruh bagian <body> website */}
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  );
}