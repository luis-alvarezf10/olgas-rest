import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fuentes alojadas en el proyecto (app/fonts), sin depender de Google en build
// Títulos: Sancreek (Tuscan, la alternativa gratuita a Cowboya Tuscan)
// Para usar Cowboya Tuscan con licencia: copiar su .woff2 a app/fonts y cambiar esta ruta.
const display = localFont({
  src: [{ path: "./fonts/sancreek-400-latin.woff2", weight: "400" }],
  variable: "--font-display",
  display: "swap",
});
// Subtítulos y nombres de pizzas: Rye
const accent = localFont({
  src: [{ path: "./fonts/rye-400-latin.woff2", weight: "400" }],
  variable: "--font-accent",
  display: "swap",
});
const serif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic-latin.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: [{ path: "./fonts/instrument-sans-latin.woff2", weight: "400 700" }],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Olga's · Pizzería artesanal",
  description:
    "Pizza de horno de leña con recetas de familia. Masa de fermentación lenta, ingredientes de temporada. Reserva o pide por WhatsApp.",
  openGraph: {
    title: "Olga's · Pizzería artesanal",
    description: "Pizza de horno de leña con recetas de familia.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#17392C" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Olga's Pizzería",
  servesCuisine: "Pizza",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Pobre Negro",
    addressLocality: "Lechería",
    addressRegion: "Anzoátegui",
    addressCountry: "VE",
  },
  telephone: "+584248260799",
  openingHours: "Mo-Su 12:00-23:00",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${accent.variable} ${serif.variable} ${sans.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
