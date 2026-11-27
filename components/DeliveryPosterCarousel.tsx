"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const posters = [
  { src: "/images/delivery-poster-1.png", alt: "Cartaz Piri Piri: entrega ao domicílio em Maputo" },
  { src: "/images/delivery-poster-2.png", alt: "Cartaz Piri Piri com menu e batatas fritas" },
  { src: "/images/delivery-poster-3.png", alt: "Cartaz Piri Piri mostrando o serviço de entrega" },
];

export default function DeliveryPosterCarousel() {
  const [active, setActive] = useState(0);
  const next = () => setActive((current) => (current + 1) % posters.length);
  const previous = () => setActive((current) => (current - 1 + posters.length) % posters.length);

  useEffect(() => {
    const timer = window.setInterval(next, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto w-full max-w-[540px]" role="region" aria-roledescription="carrossel" aria-label="Cartazes de Delivery Piri Piri">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-gold-300/70 bg-[#8f0b22]/50 shadow-2xl">
        {posters.map((poster, index) => (
          <Image
            key={poster.src}
            src={poster.src}
            alt={poster.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 92vw, 540px"
            className={`object-contain p-2 transition-opacity duration-700 sm:p-3 ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          />
        ))}
        <button type="button" onClick={previous} aria-label="Cartaz anterior" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={next} aria-label="Próximo cartaz" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-3 flex justify-center gap-2" role="group" aria-label="Escolher cartaz">
        {posters.map((poster, index) => (
          <button
            key={poster.src}
            type="button"
            aria-label={`Mostrar cartaz ${index + 1}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`h-2 rounded-full border border-white/80 transition-all ${index === active ? "w-7 bg-gold-400" : "w-2 bg-white/45 hover:bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}
