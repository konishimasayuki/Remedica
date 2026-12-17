import "./globals.css";
import { Splash } from "@/components/splash";
import { StoreProvider } from "@/lib/store";

export const metadata = {
  title: "ReMedica — Used Medical Equipment Marketplace",
  description: "審査済みの販売者から中古医療機器・医療用備品を世界中で売買できる多言語マーケットプレイス。",
  icons: { icon: "/favicon-32.png", apple: "/apple-touch-icon-180.png" },
  openGraph: { images: ["/remedica-ogp-1200x630.png"] },
};

export const viewport = {
  themeColor: "#1F6FEB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+SC:wght@400;700&family=Noto+Sans+Arabic:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&family=Noto+Sans+Thai:wght@400;700&display=swap"
        />
      </head>
      <body>
        <Splash />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
