import Image from "next/image";

export default function DeliveryPoster() {
  return (
    <div className="relative mx-auto aspect-[1080/2340] w-full max-w-[540px] overflow-hidden rounded-2xl border border-gold-300/70 bg-[#b90000] shadow-2xl sm:aspect-square lg:aspect-[1920/850]">
      <picture className="absolute inset-0">
        <source media="(max-width: 639px)" srcSet="/images/delivery-poster-mobile.webp" />
        <source media="(min-width: 640px) and (max-width: 1023px)" srcSet="/images/delivery-poster-square.webp" />
        <Image
          src="/images/delivery-poster-wide.webp"
          alt="Cartaz Piri Piri: entregas ao domicílio na Cidade de Maputo, pedidos pelo número 84 672 4350."
          fill
          priority
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 540px, 42vw"
          className="object-contain"
        />
      </picture>
    </div>
  );
}
