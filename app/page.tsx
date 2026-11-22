import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Menu from "@/components/sections/Menu";
import Builder from "@/components/sections/Builder";
import { Faq, Reviews, StickyOrder } from "@/components/sections/Proof";
import { Footer, Story, Visit } from "@/components/sections/Rest";
import { Ribbon, SmoothScroll } from "@/components/ui/Bits";

export default function Home() {
  return (
    <main>
      <SmoothScroll />
      <Hero />
      <Ribbon />
      <Process />
      <Menu />
      <Builder />
      <Reviews />
      <Story />
      <Faq />
      <Visit />
      <Footer />
      <StickyOrder />
    </main>
  );
}
