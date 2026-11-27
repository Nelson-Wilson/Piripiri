"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export default function DeliveryShareButton() {
  const [linkCopied, setLinkCopied] = useState(false);

  const shareDelivery = async () => {
    const url = new URL("/delivery", window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title: "Delivery Piri Piri", text: "Informações de entregas do Piri Piri", url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      window.prompt("Copie o link direto da página Delivery:", url);
    }
  };

  return (
    <button
      type="button"
      onClick={shareDelivery}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-black/15 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:border-gold-300 hover:text-gold-200"
    >
      <Share2 className="h-3.5 w-3.5" /> {linkCopied ? "Link copiado" : "Partilhar Delivery"}
    </button>
  );
}
