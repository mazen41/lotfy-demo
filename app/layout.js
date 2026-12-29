import "./globals.css";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata = {
  title: "L O T F Y — Women's Shoes & Bags | لطفي",
  description:
    "Lotfy World for women's shoes and bags. Damanhour stores, delivery anywhere in Egypt. Order on WhatsApp 01040005054.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
