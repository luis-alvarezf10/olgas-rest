import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Builder from "@/components/sections/Builder";
import { Faq, Reviews, StickyOrder } from "@/components/sections/Proof";
import { Footer, Visit } from "@/components/sections/Rest";
import { SmoothScroll } from "@/components/ui/Bits";
import TextLoop from "@/components/ui/TextLoop";

export default function Home() {
  return (
    <main>
      <SmoothScroll />
      <Hero />
      {/* Cintas trenzadas con la frase de la casa (React Bits · TextLoop) */}
      <div className="overflow-hidden py-2 md:-mt-10 md:py-0">
        {/* En móvil la cinta se dibuja más ancha que la pantalla para que el texto se lea grande */}
        <div className="-my-[14%] ml-[-80%] w-[260%] md:-my-[6%] md:ml-0 md:w-full">
        <TextLoop
          text="Olga's Pizzas y más"
          shape="wave"
          speed={70}
          direction="forward"
          separator="✦"
          curviness={50}
          fontSize={46}
          fontWeight={400}
          letterSpacing={3}
          uppercase
          ribbon
          ribbonColor="#EFE5D3"
          color="#17392C"
          ribbonWidth={80}
          cross
          crossColor="#E2A746"
          crossAngle={10}
          scrollBoost={1}
          pauseOnHover
          className="font-display"
        />
        </div>
      </div>
      <Process />
      <Builder />
      <Reviews />
      <Faq />
      <Visit />
      <Footer />
      <StickyOrder />
    </main>
  );
}
