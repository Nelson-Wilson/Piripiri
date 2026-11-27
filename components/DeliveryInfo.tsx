import { Bike, Phone } from "lucide-react";
import Image from "next/image";
import { telHref } from "@/lib/site";

export default function DeliveryInfo() {
  return (
    <aside
      id="delivery"
      aria-labelledby="delivery-title"
      className="relative z-10 flex h-[96px] w-[240px] shrink-0 scroll-mt-28 items-center overflow-hidden rounded-xl border border-transparent"
    >
      <Image src="/images/delivery-moto-card.webp" alt="" fill sizes="240px" className="object-contain object-right" />
      <div aria-hidden className="absolute inset-0 bg-transparent" />
      <div className="relative z-10 flex max-w-[64%] flex-col items-start justify-center gap-2 p-3">
        <h2 id="delivery-title" className="flex items-center gap-1.5 font-display text-[15px] uppercase leading-none text-gold-300">
          <Bike className="h-4 w-4 shrink-0 text-gold-300" /> Delivery Piri Piri
        </h2>
        <a href={telHref} className="btn btn-gold !rounded-md !px-2.5 !py-2 !text-[9px]">
          <Phone className="h-3.5 w-3.5" /> 84 672 4350
        </a>
      </div>
    </aside>
  );
}
