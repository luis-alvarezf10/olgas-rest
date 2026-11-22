"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Bits";
import { whatsappLink } from "@/data/menu";

// Contenido de muestra: reemplazar con reseñas reales (Google / redes de Olga's)
const reviews = [
  { quote: "La masa tiene ese borde inflado y tostado que solo da el horno de leña. Volvimos la semana siguiente.", name: "Mariana R.", note: "Cena de aniversario" },
  { quote: "Pedimos la de Olga y una Diavola para compartir. Atención cálida, sin prisas, como en casa.", name: "Jorge L.", note: "Comida familiar" },
  { quote: "Armé mi pizza desde la página y estaba lista cuando llegué. La mejor margarita de la colonia.", name: "Sofía T.", note: "Pedido para llevar" },
];

const faqs = [
  { q: "¿Necesito reservar?", a: "Para viernes y fines de semana te lo recomendamos. Reserva por WhatsApp o al teléfono y te apartamos la mesa." },
  { q: "¿Tienen opciones sin gluten o veganas?", a: "Sí. Tenemos masa sin gluten (+$30) y una pizza vegana con queso de nuez. Pregúntanos por otras adaptaciones." },
  { q: "¿Puedo pedir para llevar?", a: "Claro. Escríbenos por WhatsApp o arma tu pizza en esta página: te avisamos cuando esté lista para recoger." },
  { q: "¿Reciben grupos o celebraciones?", a: "Sí. Para grupos grandes escríbenos con unos días de anticipación y preparamos una mesa larga." },
  { q: "¿Cuál es el horario?", a: "Abrimos todos los días de 12:00 a 23:00." },
];

export function Reviews() {
  return (
    <section aria-labelledby="opiniones" className="border-t border-forest-line">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-32">
        <h2 id="opiniones" className="text-balance font-display text-5xl leading-[0.9] md:text-[4.5rem]">
          Lo que dicen en la mesa
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col border-t border-cream/20 pt-8">
              <div className="flex gap-1 text-gold" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8L12 2.5Z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-5 flex-1 font-serif text-[1.55rem] italic leading-snug text-cream">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm text-cream-dim">
                <span className="text-cream">{r.name}</span> · {r.note}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-12 text-xs text-cream-dim/70">Reseñas de muestra para la propuesta.</p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section aria-labelledby="preguntas" className="border-t border-forest-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-28 md:px-10 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 id="preguntas" className="text-balance font-display text-5xl leading-[0.9] md:text-[4.5rem]">
            Antes de venir
          </h2>
          <p className="mt-5 max-w-sm font-serif text-xl italic text-cream-dim">
            ¿Otra duda? Escríbenos y te contestamos en un rato.
          </p>
          <a href={whatsappLink("¡Hola Olga's! Tengo una pregunta.")} target="_blank" rel="noopener noreferrer" className="btn-line mt-8">
            <Icon name="chat" size={16} /> Preguntar por WhatsApp
          </a>
        </div>
        <div className="divide-y divide-forest-line border-y border-forest-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-[1.45rem] text-cream">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cream/30 transition-transform duration-300 ease-out group-open:rotate-45">
                  <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M6 1v10M1 6h10" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 leading-relaxed text-cream-dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Botón fijo en móvil: aparece tras el hero y se oculta donde ya hay botones o texto abajo */
export function StickyOrder() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hiders = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? hiders.add(e.target) : hiders.delete(e.target)));
        update();
      },
      { threshold: 0 }
    );
    document.querySelectorAll("[data-hide-sticky]").forEach((el) => io.observe(el));
    const update = () => setShow(window.scrollY > window.innerHeight * 0.85 && hiders.size === 0);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-forest-deep/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 ease-out md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <a
        href={whatsappLink("¡Hola Olga's! Quisiera hacer un pedido.")}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="btn w-full bg-gradient-to-b from-[#F8E8C2] to-[#E7C27C] font-semibold text-forest"
      >
        <Icon name="chat" size={16} /> Pedir por WhatsApp
      </a>
    </div>
  );
}
