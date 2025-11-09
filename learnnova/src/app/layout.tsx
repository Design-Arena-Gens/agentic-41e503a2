import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppDataProvider } from "@/context/AppDataContext";

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-learnnova-body",
  subsets: ["devanagari"],
  weight: ["400", "500", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-learnnova-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Learnnova – तुझा स्मार्ट अभ्यास साथी",
  description:
    "Learnnova ही विद्यार्थ्यांसाठी AI-सक्षम वैयक्तिक सहाय्यक अ‍ॅप आहे. आपल्या अभ्यास, झोप, सवयी आणि प्रेरणा प्रवासाला नवा वेग मिळवा.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr">
      <body className={`${notoDevanagari.variable} ${spaceGrotesk.variable}`}>
        <AppDataProvider>{children}</AppDataProvider>
      </body>
    </html>
  );
}
