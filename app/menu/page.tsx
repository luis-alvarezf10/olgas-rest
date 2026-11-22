import type { Metadata } from "next";
import FullMenu from "@/components/menu/FullMenu";
import { Footer } from "@/components/sections/Rest";
import { StickyOrder } from "@/components/sections/Proof";
import { SmoothScroll } from "@/components/ui/Bits";
import { Nav } from "@/components/ui/Nav";
import { menu } from "@/data/menu";

export const metadata: Metadata = {
  title: "La carta · Olga's Pizzería artesanal",
  description:
    "Pizzas de horno de leña, entradas, ensaladas, bebidas y postres. Consulta precios y pide por WhatsApp.",
};

// Datos estructurados del menú para buscadores
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "La carta de Olga's",
  hasMenuItem: menu.map((m) => ({
    "@type": "MenuItem",
    name: m.name,
    description: m.description,
    offers: { "@type": "Offer", price: m.price, priceCurrency: "MXN" },
  })),
};

export default function MenuPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SmoothScroll />
      <Nav />
      <FullMenu />
      <Footer />
      <StickyOrder />
    </main>
  );
}
