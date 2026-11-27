import Image from "next/image";
import { ArrowRight, Bike, MapPin, Phone } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import DeliveryShareButton from "@/components/DeliveryShareButton";
import DeliveryPosterCarousel from "@/components/DeliveryPosterCarousel";
import { telHref } from "@/lib/site";

const steps = [
  "Ligue para fazer o seu pedido.",
  "Indique os pratos e a morada de entrega.",
  "Receba o seu pedido na Cidade de Maputo.",
];

export default function DeliveryPage() {
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden">
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#8f0b22] pb-12 pt-28 lg:py-16">
          <Image
            src="/images/bg/delivery-moto.webp"
            alt="Entrega Piri Piri em Maputo"
            fill
            priority
            sizes="100vw"
            className="z-0 object-cover"
          />
          <div aria-hidden className="absolute inset-0 z-[1] bg-gradient-to-r from-black/65 via-black/40 to-black/30" />

          <div className="container-x relative z-10 grid items-center gap-8 lg:grid-cols-[0.9fr_1fr] lg:gap-12">
            <div className="max-w-[620px]">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-gold-300">
                <Bike className="h-4 w-4" /> Delivery Piri Piri
              </p>
              <h1 className="h-display mt-4 text-[15vw] leading-[0.92] text-white sm:text-[10vw] lg:text-[68px]">
                Entrega ao domicílio
              </h1>
              <p className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/90">
                Peça por chamada e receba os seus pratos Piri Piri na Cidade de Maputo.
              </p>
              <p className="mt-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-gold-200">
                <MapPin className="h-4 w-4" /> Entregas na Cidade de Maputo
              </p>
              <div className="mt-6 border-t border-white/20 pt-5">
                <h2 className="font-display text-[21px] uppercase text-gold-300">Como funciona</h2>
                <ol className="mt-3 space-y-2.5">
                  {steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-[12.5px] leading-relaxed text-white/90">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-400 text-[10px] font-extrabold text-[#111]">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-3 flex items-center gap-2 text-[11px] text-white/80">
                  <Phone className="h-3.5 w-3.5 text-gold-300" /> Pedidos por chamada: 84 672 4350
                </p>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={telHref} className="btn btn-gold !rounded-lg !px-5 !py-3 !text-[11px]">
                  <Phone className="h-4 w-4" /> Ligar: 84 672 4350 <ArrowRight className="h-4 w-4" />
                </a>
                <DeliveryShareButton />
              </div>
            </div>

            <DeliveryPosterCarousel />
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
