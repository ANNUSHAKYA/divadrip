import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Diva Drip | Premium Luxury Women's Fashion Boutique",
  description: "Discover curated Western wear designed for women who love elegance and confidence. Shop our exclusive dresses, co-ord sets, tops, and luxury fashion accessories.",
  keywords: ["women's clothing", "luxury boutique", "western wear", "dresses", "co-ord sets", "fashion online", "Diva Drip"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-primary-bg text-primary-text font-poppins selection:bg-accent-wine selection:text-white">
        <ShopProvider>
          {children}
        </ShopProvider>
      </body>
    </html>
  );
}
